import { anchor, closest, combine, emit, follow, label, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, capture, type Disposer } from '../lib/motion/env.ts';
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

/** A hue within one turn; a full turn stays 360, so the hue bar's end is its end and not its start. */
const turn = (h: number): number => (h >= 0 && h <= 360 ? h : ((h % 360) + 360) % 360);

/**
 * A colour picker (`.cz-color`): an area (`.cz-color-area`), hue and opacity bars (`.cz-color-bar[data-channel]`),
 * a hex field, a percent field, swatches (`.cz-color-chip` with `data-value`) and an eyedropper button
 * (`[data-eyedropper]`) that shows only where the browser has one. Its value starts from `data-value`. Pointer and
 * keys (arrows, Shift for ten, Home and End for the ends) move the thumbs; a swatch, the eyedropper or a typed hex
 * glide every thumb there at once. The swatch of the colour in force is `aria-pressed="true"`. The area reads its value
 * out in the words of `data-label-area`, with `{saturation}` and `{brightness}` in it. Fires `cz:input` while the
 * colour moves and `cz:change` when it settles, both with a `ColorDetail`; dispatch `cz:color-set` with a hex string
 * as detail to set it from outside.
 */
export function colorPicker(root: HTMLElement): Disposer {
  const area = root.querySelector<HTMLElement>('.cz-color-area');
  const hue = root.querySelector<HTMLElement>('.cz-color-bar[data-channel="hue"]');
  const alpha = root.querySelector<HTMLElement>('.cz-color-bar[data-channel="alpha"]');
  const hexInput = root.querySelector<HTMLInputElement>('.cz-color-hex');
  const percentInput = root.querySelector<HTMLInputElement>('.cz-color-percent');
  const chips = root.querySelector<HTMLElement>('.cz-color-swatches');
  const thumbOf = (part: HTMLElement | null): HTMLElement | null => part?.querySelector('.cz-color-thumb') ?? null;
  const controller = new AbortController();
  const { signal } = controller;
  // Everything the picker writes on the page goes back as it was when it is undone.
  const t = track(signal);

  const start = toHsva(parseHex(root.dataset.value ?? '') ?? { r: 102, g: 102, b: 204, a: 1 });
  let target: Hsva = start;
  const current = (): Hsva => ({ h: springs.h.value, s: springs.s.value, v: springs.v.value, a: springs.a.value });

  let frame = 0;
  const paint = (): void => {
    frame = 0;
    const color = current();
    const hex = toHex({ ...color, a: 1 });
    t.style(root, '--cz-color-h', String(color.h));
    t.style(root, '--cz-color', hex);
    t.style(root, '--cz-color-a', String(color.a));
    const at = (part: HTMLElement | null, x: number, y = 0.5): void => {
      const thumb = thumbOf(part);
      if (!part || !thumb) return;
      t.style(thumb, 'translate', `${x * part.clientWidth}px ${part === area ? y * part.clientHeight : 0}px`);
    };
    at(area, color.s, 1 - color.v);
    at(hue, color.h / 360);
    at(alpha, color.a);
    if (area) {
      t.attr(area, 'aria-valuenow', String(Math.round(color.s * 100)));
      const words = label(root, 'area', {
        saturation: Math.round(color.s * 100),
        brightness: Math.round(color.v * 100),
      });
      t.attr(area, 'aria-valuetext', words || null);
    }
    if (hue) t.attr(hue, 'aria-valuenow', String(Math.round(color.h)));
    if (alpha) t.attr(alpha, 'aria-valuenow', String(Math.round(color.a * 100)));
  };
  const schedule = (): void => {
    if (frame || signal.aborted) return;
    frame = requestAnimationFrame(paint);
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
  const hexOf = (value: string | undefined): string | null => {
    const parsed = parseHex(value ?? '');
    return parsed ? toHex(toHsva(parsed)) : null;
  };
  const swatches = (): HTMLElement[] => [...(chips?.querySelectorAll<HTMLElement>('.cz-color-chip') ?? [])];
  const chosen = (): HTMLElement | null =>
    swatches().find((chip) => hexOf(chip.dataset.value) === toHex(target)) ?? null;
  // The swatch of the colour in force is pressed, so forced colours and screen readers can tell it from the rest.
  const mark = (): void => {
    const pressed = chosen();
    for (const chip of swatches()) t.attr(chip, 'aria-pressed', String(chip === pressed));
  };
  const fields = (color: Hsva): void => {
    if (hexInput && document.activeElement !== hexInput)
      hexInput.value = toHex({ ...color, a: 1 })
        .slice(1)
        .toUpperCase();
    if (percentInput && document.activeElement !== percentInput) percentInput.value = String(Math.round(color.a * 100));
    if (hexInput) t.attr(hexInput, 'aria-invalid', null);
    if (percentInput) t.attr(percentInput, 'aria-invalid', null);
  };
  let plate: ReturnType<typeof glide> | null = null;
  // The colour last told with cz:change, so one change is told once: Enter in a field and then leaving it, or a key
  // at a bar's end, tell nothing new.
  let told = detail(start).value;
  const tell = (type: 'cz:input' | 'cz:change'): void => {
    const now = detail(target);
    if (type === 'cz:change') {
      if (now.value === told) return;
      told = now.value;
    }
    emit<ColorDetail>(root, type, now);
    if (type === 'cz:change') plate?.select();
  };
  /** Heads for a colour: dragged thumbs on a stiff spring, jumps (a swatch, a typed value) on a smooth one. */
  const go = (next: Hsva, how: 'drag' | 'glide' | 'jump'): void => {
    // Hue takes the short way round.
    let h = next.h;
    const from = springs.h.target;
    while (h - from > 180) h -= 360;
    while (from - h > 180) h += 360;
    target = { ...next, h: turn(next.h) };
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
    mark();
  };
  paint();
  fields(start);
  mark();

  // A drag in progress lets go when the picker is undone: its listeners go, and the pointer is released.
  let letGo = (): void => {};
  const dragOn = (part: HTMLElement | null, apply: (x: number, y: number) => Hsva): void => {
    part?.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        letGo();
        const drag = new AbortController();
        const options = { signal: drag.signal };
        capture(part, event.pointerId);
        part.focus({ preventScroll: true });
        t.attr(part, 'data-dragging', '');
        const box = part.getBoundingClientRect();
        const at = (e: PointerEvent): void => {
          go(apply(clamp((e.clientX - box.left) / box.width), clamp((e.clientY - box.top) / box.height)), 'drag');
          tell('cz:input');
        };
        at(event);
        const release = (): void => {
          drag.abort();
          if (part.hasPointerCapture?.(event.pointerId)) part.releasePointerCapture(event.pointerId);
          t.attr(part, 'data-dragging', null);
          letGo = () => {};
        };
        letGo = release;
        const end = (): void => {
          release();
          tell('cz:change');
        };
        part.addEventListener('pointermove', at, options);
        part.addEventListener('pointerup', end, options);
        part.addEventListener('pointercancel', end, options);
      },
      { signal },
    );
  };
  dragOn(area, (x, y) => ({ ...target, s: x, v: 1 - y }));
  dragOn(hue, (x) => ({ ...target, h: x * 360 }));
  dragOn(alpha, (x) => ({ ...target, a: x }));

  const keysOn = (
    part: HTMLElement | null,
    apply: (dx: number, dy: number) => Hsva,
    ends: (end: boolean) => Hsva,
  ): void => {
    part?.addEventListener(
      'keydown',
      (event) => {
        let next: Hsva;
        if (event.key === 'Home' || event.key === 'End') next = ends(event.key === 'End');
        else {
          const step = event.shiftKey ? 10 : 1;
          const dx = event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0;
          const dy = event.key === 'ArrowUp' ? step : event.key === 'ArrowDown' ? -step : 0;
          if (!dx && !dy) return;
          next = apply(dx, dy);
        }
        event.preventDefault();
        go(next, 'jump');
        tell('cz:input');
        tell('cz:change');
      },
      { signal },
    );
  };
  // Home and End take the area's saturation to none or full, and a bar to its start or end.
  keysOn(
    area,
    (dx, dy) => ({ ...target, s: clamp(target.s + dx / 100), v: clamp(target.v + dy / 100) }),
    (end) => ({ ...target, s: end ? 1 : 0 }),
  );
  keysOn(
    hue,
    (dx, dy) => ({ ...target, h: (target.h + dx + dy + 360) % 360 }),
    (end) => ({ ...target, h: end ? 360 : 0 }),
  );
  keysOn(
    alpha,
    (dx, dy) => ({ ...target, a: clamp(target.a + (dx + dy) / 100) }),
    (end) => ({ ...target, a: end ? 1 : 0 }),
  );

  const typeHex = (): void => {
    if (!hexInput) return;
    const parsed = parseHex(hexInput.value);
    if (!parsed) {
      t.attr(hexInput, 'aria-invalid', 'true');
      return;
    }
    const next = toHsva(parsed);
    // Four or eight digits say how opaque the colour is; without them the opacity stays.
    const digits = hexInput.value.trim().replace('#', '').length;
    go({ ...next, a: digits === 4 || digits === 8 ? next.a : target.a }, 'glide');
    tell('cz:change');
  };
  const typePercent = (): void => {
    if (!percentInput) return;
    const typed = percentInput.value.replace('%', '').trim();
    // An emptied field keeps the opacity, and shows it again.
    if (typed === '') {
      percentInput.value = String(Math.round(target.a * 100));
      t.attr(percentInput, 'aria-invalid', null);
      return;
    }
    const value = Number(typed);
    if (!Number.isFinite(value)) {
      t.attr(percentInput, 'aria-invalid', 'true');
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
    plate = glide(chips, { items: '.cz-color-chip', selected: chosen, hover: true });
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
  if (dropper) t.attr(dropper, 'hidden', EyeDropper ? null : '');
  dropper?.addEventListener(
    'click',
    async () => {
      if (!EyeDropper) return;
      try {
        const result = await new EyeDropper().open();
        const parsed = parseHex(result.sRGBHex);
        // A colour picked after the picker was undone goes nowhere.
        if (parsed && !signal.aborted) {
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
      // The page set it, so it is told nothing; a change from here on is measured from it.
      told = detail(target).value;
      plate?.select({ instant: true });
    },
    { signal },
  );
  // A picker in a popover measures again once it shows, so its thumbs land where they belong.
  const observer = new ResizeObserver(schedule);
  if (area) observer.observe(area);
  return combine([
    () => controller.abort(),
    () => cancelAnimationFrame(frame),
    () => observer.disconnect(),
    () => {
      for (const spring of Object.values(springs)) spring.stop();
    },
    () => plate?.destroy(),
    () => letGo(),
  ]);
}

/**
 * A colour field (`.cz-color-field` with a `.cz-color-dot`, a `.cz-color-text` and a `popovertarget` holding a
 * picker): it shows the picker's colour as it moves, and opens the picker on its own value (`data-value`). Where the
 * browser has no anchor positioning, the open picker is placed beside the field by script, before it or after it where
 * there is no room, and follows it as the page scrolls or resizes.
 */
export function colorField(root: HTMLElement): Disposer {
  const id = root.getAttribute('popovertarget');
  const popover = id ? document.getElementById(id) : null;
  const picker = popover?.querySelector<HTMLElement>('.cz-color');
  if (!popover || !picker) return () => {};
  const dot = root.querySelector<HTMLElement>('.cz-color-dot');
  const text = root.querySelector<HTMLElement>('.cz-color-text');
  const opacity = root.querySelector<HTMLElement>('.cz-color-opacity');
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const show = (value: string): void => {
    const parsed = parseHex(value);
    if (!parsed) return;
    // The field's value is its own, and stays with it when it is undone.
    root.dataset.value = value;
    const hex = toHex({ ...toHsva(parsed), a: 1 });
    if (dot) t.style(dot, '--cz-swatch', value);
    if (text) text.textContent = hex.slice(1).toUpperCase();
    if (opacity) opacity.textContent = `${Math.round(parsed.a * 100)}%`;
  };
  show(root.dataset.value ?? '#6666cc');
  const untie = anchor(root, popover);
  // The picker opens beside its field, not under it, so the popover leaves its placing to this part.
  t.attr(popover, 'data-placed', '');
  // Beside the field, toward the middle of the window: before it, or after it where there is no room.
  const beside = (field: Element, popup: HTMLElement): void => {
    const box = field.getBoundingClientRect();
    const width = popup.offsetWidth;
    const height = popup.offsetHeight;
    const before = rtl(field) ? box.right + 8 : box.left - width - 8;
    const after = rtl(field) ? box.left - width - 8 : box.right + 8;
    const fits = (left: number): boolean => left >= 8 && left + width <= innerWidth - 8;
    t.style(popup, 'position', 'fixed');
    t.style(popup, 'margin', '0');
    t.style(popup, 'left', `${fits(before) ? before : after}px`);
    t.style(popup, 'top', `${Math.max(8, Math.min(box.top, innerHeight - height - 8))}px`);
  };
  let unfollow: Disposer = () => {};
  popover.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState === 'open') {
        picker.dispatchEvent(new CustomEvent('cz:color-set', { detail: root.dataset.value }));
      }
    },
    { signal },
  );
  popover.addEventListener(
    'toggle',
    (event) => {
      unfollow();
      unfollow = (event as ToggleEvent).newState === 'open' ? follow(root, popover, beside) : () => {};
    },
    { signal },
  );
  const follows = (event: Event): void => show((event as CustomEvent<ColorDetail>).detail.value);
  picker.addEventListener('cz:input', follows, { signal });
  picker.addEventListener('cz:change', follows, { signal });
  return () => {
    unfollow();
    untie();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior[] = [
  { selector: '.cz-color', attach: colorPicker },
  { selector: '.cz-color-field', attach: colorField },
];
