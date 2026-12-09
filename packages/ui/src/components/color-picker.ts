import { anchor, anchors, closest, combine } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';

/** A colour as the picker holds it: hue in degrees, saturation, brightness and opacity from 0 to 1. */
export interface Hsva {
  readonly h: number;
  readonly s: number;
  readonly v: number;
  readonly a: number;
}
/** What `cz:input` (while it moves) and `cz:change` (when it is let go) carry from a colour picker. */
export interface ColorDetail {
  /** `#rrggbb`, or `#rrggbbaa` below full opacity. */
  readonly value: string;
  readonly hex: string;
  readonly alpha: number;
}

const two = (n: number): string => Math.round(n).toString(16).padStart(2, '0');
const clamp = (n: number, low = 0, high = 1): number => Math.min(high, Math.max(low, n));

/** Reads #rgb, #rgba, #rrggbb or #rrggbbaa, with or without the #. Null for anything else. */
export function parseHex(text: string): { r: number; g: number; b: number; a: number } | null {
  let hex = text.trim().replace(/^#/, '');
  if (!/^[0-9a-f]+$/i.test(hex) || ![3, 4, 6, 8].includes(hex.length)) return null;
  if (hex.length <= 4) hex = [...hex].map((c) => c + c).join('');
  const n = (i: number): number => Number.parseInt(hex.slice(i, i + 2), 16);
  return { r: n(0), g: n(2), b: n(4), a: hex.length === 8 ? n(6) / 255 : 1 };
}

export function toHsva({ r, g, b, a }: { r: number; g: number; b: number; a: number }): Hsva {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  let h = 0;
  if (d > 0) {
    if (max === R) h = ((G - B) / d) % 6;
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
  }
  return { h: (h * 60 + 360) % 360, s: max === 0 ? 0 : d / max, v: max, a };
}

export function toRgb({ h, s, v }: Hsva): { r: number; g: number; b: number } {
  const f = (n: number): number => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: f(5) * 255, g: f(3) * 255, b: f(1) * 255 };
}

export function toHex(color: Hsva): string {
  const { r, g, b } = toRgb(color);
  return `#${two(r)}${two(g)}${two(b)}${color.a < 1 ? two(color.a * 255) : ''}`;
}

/**
 * A colour picker (`.cz-color`): an area (`.cz-color-area`), hue and opacity bars (`.cz-color-bar[data-channel]`),
 * a hex field, a percent field, swatches (`.cz-color-chip` with `data-value`) and an eyedropper button
 * (`[data-eyedropper]`) that shows only where the browser has one. Its value starts from `data-value`. Pointer and
 * keys (arrows, Shift for ten) move the thumbs; a swatch, the eyedropper or a typed hex glide every thumb there at
 * once. Fires `cz:input` while the colour moves and `cz:change` when it settles, both with a `ColorDetail`; dispatch
 * `cz:color-set` with a hex string as detail to set it from outside.
 */
export function colorPicker(root: HTMLElement): Disposer {
  const area = root.querySelector<HTMLElement>('.cz-color-area');
  const hue = root.querySelector<HTMLElement>('.cz-color-bar[data-channel="hue"]');
  const alpha = root.querySelector<HTMLElement>('.cz-color-bar[data-channel="alpha"]');
  const hexInput = root.querySelector<HTMLInputElement>('.cz-color-hex');
  const percentInput = root.querySelector<HTMLInputElement>('.cz-color-percent');
  const chips = root.querySelector<HTMLElement>('.cz-color-swatches');
  const thumbOf = (part: HTMLElement | null): HTMLElement | null => part?.querySelector('.cz-color-thumb') ?? null;

  const start = toHsva(parseHex(root.dataset.value ?? '') ?? { r: 102, g: 102, b: 204, a: 1 });
  let target: Hsva = start;
  const current = (): Hsva => ({ h: springs.h.value, s: springs.s.value, v: springs.v.value, a: springs.a.value });

  let queued = false;
  const paint = (): void => {
    queued = false;
    const color = current();
    const hex = toHex({ ...color, a: 1 });
    root.style.setProperty('--cz-color-h', String(color.h));
    root.style.setProperty('--cz-color', hex);
    root.style.setProperty('--cz-color-a', String(color.a));
    const at = (part: HTMLElement | null, x: number, y = 0.5): void => {
      const thumb = thumbOf(part);
      if (!part || !thumb) return;
      thumb.style.translate = `${x * part.clientWidth}px ${part === area ? y * part.clientHeight : 0}px`;
    };
    at(area, color.s, 1 - color.v);
    at(hue, color.h / 360);
    at(alpha, color.a);
    area?.setAttribute(
      'aria-valuetext',
      `Saturation ${Math.round(color.s * 100)}%, brightness ${Math.round(color.v * 100)}%`,
    );
    hue?.setAttribute('aria-valuenow', String(Math.round(color.h)));
    alpha?.setAttribute('aria-valuenow', String(Math.round(color.a * 100)));
  };
  const schedule = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  };
  const springs = {
    h: new Spring(start.h, { config: SPRING.lead, onUpdate: schedule }),
    s: new Spring(start.s, { config: SPRING.lead, precision: 0.0005, onUpdate: schedule }),
    v: new Spring(start.v, { config: SPRING.lead, precision: 0.0005, onUpdate: schedule }),
    a: new Spring(start.a, { config: SPRING.lead, precision: 0.0005, onUpdate: schedule }),
  };

  const detail = (color: Hsva): ColorDetail => {
    const hex = toHex({ ...color, a: 1 });
    return { value: toHex(color), hex, alpha: Math.round(color.a * 100) / 100 };
  };
  const fields = (color: Hsva): void => {
    if (hexInput && document.activeElement !== hexInput)
      hexInput.value = toHex({ ...color, a: 1 })
        .slice(1)
        .toUpperCase();
    if (percentInput && document.activeElement !== percentInput) percentInput.value = String(Math.round(color.a * 100));
    hexInput?.removeAttribute('aria-invalid');
    percentInput?.removeAttribute('aria-invalid');
  };
  let plate: ReturnType<typeof glide> | null = null;
  const tell = (type: 'cz:input' | 'cz:change'): void => {
    root.dispatchEvent(new CustomEvent<ColorDetail>(type, { bubbles: true, detail: detail(target) }));
    if (type === 'cz:change') plate?.select();
  };
  /** Heads for a colour: dragged thumbs on a stiff spring, jumps (a swatch, a typed value) on a smooth one. */
  const go = (next: Hsva, how: 'drag' | 'glide' | 'jump'): void => {
    // Hue takes the short way round.
    let h = next.h;
    const from = springs.h.target;
    while (h - from > 180) h -= 360;
    while (from - h > 180) h += 360;
    target = { ...next, h: ((next.h % 360) + 360) % 360 };
    const config = how === 'drag' ? SPRING.lead : SPRING.smooth;
    if (how === 'jump' || byKeyboard()) {
      springs.h.jump(target.h);
      springs.s.jump(next.s);
      springs.v.jump(next.v);
      springs.a.jump(next.a);
    } else {
      springs.h.to(h, config);
      springs.s.to(next.s, config);
      springs.v.to(next.v, config);
      springs.a.to(next.a, config);
      void springs.h.settled().then(() => {
        if (springs.h.resting) springs.h.jump(((springs.h.value % 360) + 360) % 360);
      });
    }
    fields(target);
  };
  paint();
  fields(start);

  const controller = new AbortController();
  const { signal } = controller;
  const dragOn = (part: HTMLElement | null, apply: (x: number, y: number) => Hsva): void => {
    part?.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        part.setPointerCapture(event.pointerId);
        part.focus({ preventScroll: true });
        part.dataset.dragging = '';
        const box = part.getBoundingClientRect();
        const at = (e: PointerEvent): void => {
          go(apply(clamp((e.clientX - box.left) / box.width), clamp((e.clientY - box.top) / box.height)), 'drag');
          tell('cz:input');
        };
        at(event);
        const end = (): void => {
          part.removeEventListener('pointermove', at);
          part.removeEventListener('pointerup', end);
          part.removeEventListener('pointercancel', end);
          delete part.dataset.dragging;
          tell('cz:change');
        };
        part.addEventListener('pointermove', at);
        part.addEventListener('pointerup', end);
        part.addEventListener('pointercancel', end);
      },
      { signal },
    );
  };
  dragOn(area, (x, y) => ({ ...target, s: x, v: 1 - y }));
  dragOn(hue, (x) => ({ ...target, h: x * 360 }));
  dragOn(alpha, (x) => ({ ...target, a: x }));

  const keysOn = (part: HTMLElement | null, apply: (dx: number, dy: number) => Hsva): void => {
    part?.addEventListener(
      'keydown',
      (event) => {
        const step = event.shiftKey ? 10 : 1;
        const dx = event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0;
        const dy = event.key === 'ArrowUp' ? step : event.key === 'ArrowDown' ? -step : 0;
        if (!dx && !dy) return;
        event.preventDefault();
        go(apply(dx, dy), 'jump');
        tell('cz:input');
        tell('cz:change');
      },
      { signal },
    );
  };
  keysOn(area, (dx, dy) => ({ ...target, s: clamp(target.s + dx / 100), v: clamp(target.v + dy / 100) }));
  keysOn(hue, (dx, dy) => ({ ...target, h: (target.h + dx + dy + 360) % 360 }));
  keysOn(alpha, (dx, dy) => ({ ...target, a: clamp(target.a + (dx + dy) / 100) }));

  const typeHex = (): void => {
    if (!hexInput) return;
    const parsed = parseHex(hexInput.value);
    if (!parsed) {
      hexInput.setAttribute('aria-invalid', 'true');
      return;
    }
    const next = toHsva(parsed);
    go({ ...next, a: hexInput.value.replace('#', '').length === 8 ? next.a : target.a }, 'glide');
    tell('cz:change');
  };
  const typePercent = (): void => {
    if (!percentInput) return;
    const value = Number(percentInput.value.replace('%', ''));
    if (!Number.isFinite(value)) {
      percentInput.setAttribute('aria-invalid', 'true');
      return;
    }
    go({ ...target, a: clamp(value / 100) }, 'glide');
    tell('cz:change');
  };
  for (const [input, commit] of [
    [hexInput, typeHex],
    [percentInput, typePercent],
  ] as const) {
    input?.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commit();
          input.select();
        }
      },
      { signal },
    );
    input?.addEventListener('change', commit, { signal });
  }

  if (chips) {
    const hexOf = (value: string | undefined): string | null => {
      const parsed = parseHex(value ?? '');
      return parsed ? toHex(toHsva(parsed)) : null;
    };
    plate = glide(chips, {
      items: '.cz-color-chip',
      selected: () =>
        [...chips.querySelectorAll<HTMLElement>('.cz-color-chip')].find(
          (chip) => hexOf(chip.dataset.value) === toHex(target),
        ) ?? null,
      hover: true,
    });
    chips.addEventListener(
      'click',
      (event) => {
        const chip = closest(event.target, '.cz-color-chip');
        const parsed = parseHex(chip?.dataset.value ?? '');
        if (!parsed) return;
        go(toHsva(parsed), 'glide');
        tell('cz:change');
      },
      { signal },
    );
  }

  const dropper = root.querySelector<HTMLElement>('[data-eyedropper]');
  type EyeDropperLike = new () => { open(): Promise<{ sRGBHex: string }> };
  const EyeDropper = (globalThis as { EyeDropper?: EyeDropperLike }).EyeDropper;
  if (dropper) dropper.hidden = !EyeDropper;
  dropper?.addEventListener(
    'click',
    async () => {
      if (!EyeDropper) return;
      try {
        const result = await new EyeDropper().open();
        const parsed = parseHex(result.sRGBHex);
        if (parsed) {
          go({ ...toHsva(parsed), a: target.a }, 'glide');
          tell('cz:change');
        }
      } catch {}
    },
    { signal },
  );
  root.addEventListener(
    'cz:color-set',
    (event) => {
      const parsed = parseHex(String((event as CustomEvent<string>).detail ?? ''));
      if (parsed) go(toHsva(parsed), 'jump');
      plate?.select({ instant: true });
    },
    { signal },
  );
  // A picker in a popover measures again once it shows, so its thumbs land where they belong.
  const observer = new ResizeObserver(schedule);
  if (area) observer.observe(area);
  return combine([
    () => controller.abort(),
    () => observer.disconnect(),
    () => {
      for (const spring of Object.values(springs)) spring.stop();
    },
    () => plate?.destroy(),
  ]);
}

/**
 * A colour field (`.cz-color-field` with a `.cz-color-dot`, a `.cz-color-text` and a `popovertarget` holding a
 * picker): it shows the picker's colour as it moves, and opens the picker on its own value (`data-value`).
 */
export function colorField(root: HTMLElement): Disposer {
  const id = root.getAttribute('popovertarget');
  const popover = id ? document.getElementById(id) : null;
  const picker = popover?.querySelector<HTMLElement>('.cz-color');
  if (!popover || !picker) return () => {};
  const dot = root.querySelector<HTMLElement>('.cz-color-dot');
  const text = root.querySelector<HTMLElement>('.cz-color-text');
  const opacity = root.querySelector<HTMLElement>('.cz-color-opacity');
  const show = (value: string): void => {
    const parsed = parseHex(value);
    if (!parsed) return;
    root.dataset.value = value;
    const hex = toHex({ ...toHsva(parsed), a: 1 });
    dot?.style.setProperty('--c', value);
    if (text) text.textContent = hex.slice(1).toUpperCase();
    if (opacity) opacity.textContent = `${Math.round(parsed.a * 100)}%`;
  };
  show(root.dataset.value ?? '#6666cc');
  const controller = new AbortController();
  const { signal } = controller;
  anchor(root, popover);
  popover.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState === 'open') {
        picker.dispatchEvent(new CustomEvent('cz:color-set', { detail: root.dataset.value }));
      }
    },
    { signal },
  );
  // Without anchor positioning, the same place by script: before the field, or after it where there is no room.
  popover.addEventListener(
    'toggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open' || anchors()) return;
      const field = root.getBoundingClientRect();
      const width = popover.offsetWidth;
      const height = popover.offsetHeight;
      const left = field.left - width - 8 >= 8 ? field.left - width - 8 : field.right + 8;
      const top = Math.max(8, Math.min(field.top, innerHeight - height - 8));
      Object.assign(popover.style, { position: 'fixed', margin: '0', left: `${left}px`, top: `${top}px` });
    },
    { signal },
  );
  for (const type of ['cz:input', 'cz:change']) {
    picker.addEventListener(type, (event) => show((event as CustomEvent<ColorDetail>).detail.value), { signal });
  }
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior[] = [
  { selector: '.cz-color', attach: colorPicker },
  { selector: '.cz-color-field', attach: colorField },
];
