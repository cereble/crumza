import { track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { calm, capture, type Disposer, localeOf } from '../lib/motion/env.ts';
import { SPRING, Spring, springEasing } from '../lib/motion/spring.ts';

/** A number with commas between its thousands, as English writes 12,345 and India 1,00,000. */
const THOUSANDS = /(?<![\d.,])[1-9]\d{0,2}(?:,\d{2,3})*,\d{3}(?![\d,])/g;

/**
 * Works out a typed sum such as `240/2`, `(12 + 4) * 3` or `-8`: numbers, + − × ÷ and brackets, nothing else.
 * Returns null for anything it cannot read. A comma is a decimal mark, as in `1,5`; with a `locale` that writes commas
 * between thousands, `1,000` is a thousand.
 */
export function sum(text: string, locale?: string): number | null {
  const grouped = locale !== undefined && new Intl.NumberFormat(locale).format(12345).includes(',');
  const source = (grouped ? text.replace(THOUSANDS, (number) => number.replaceAll(',', '')) : text)
    .replace(/[×x]/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.');
  let at = 0;
  const space = (): void => {
    while (source[at] === ' ') at += 1;
  };
  const number = (): number | null => {
    space();
    const match = /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(source.slice(at));
    if (!match) return null;
    at += match[0].length;
    return Number(match[0]);
  };
  const factor = (): number | null => {
    space();
    if (source[at] === '-' || source[at] === '+') {
      const sign = source[at] === '-' ? -1 : 1;
      at += 1;
      const value = factor();
      return value === null ? null : sign * value;
    }
    if (source[at] === '(') {
      at += 1;
      const value = expression();
      space();
      if (source[at] !== ')') return null;
      at += 1;
      return value;
    }
    return number();
  };
  const term = (): number | null => {
    let value = factor();
    for (space(); value !== null && (source[at] === '*' || source[at] === '/'); space()) {
      const op = source[at];
      at += 1;
      const next = factor();
      if (next === null) return null;
      value = op === '*' ? value * next : value / next;
    }
    return value;
  };
  const expression = (): number | null => {
    let value = term();
    for (space(); value !== null && (source[at] === '+' || source[at] === '-'); space()) {
      const op = source[at];
      at += 1;
      const next = term();
      if (next === null) return null;
      value = op === '+' ? value + next : value - next;
    }
    return value;
  };
  const value = expression();
  space();
  return value !== null && at === source.length && Number.isFinite(value) ? value : null;
}

/** How a scrub field writes a number: as many decimals as its step has, and no trailing zeros. */
export function formatNumber(value: number, step: number): string {
  const places = Math.min(4, (String(step).split('.')[1] ?? '').length);
  return String(Number(value.toFixed(places)));
}

const GIVE = 6;

/**
 * A scrub field (`.cz-scrub` with a `.cz-scrub-handle` and a `.cz-scrub-input`, limits and step as `data-min`,
 * `data-max` and `data-step` on the input). Dragging the handle sideways changes the number, faster the faster you
 * move (Shift ×10, Alt ×0.1), with the pointer held in place where the browser allows; past a limit the field leans
 * and springs back. Typing takes sums; Enter or leaving the field keeps it, Escape puts the last value back. The
 * arrows step (Shift ×10, Alt ×0.1), Page Up and Page Down step ten. The input fires `input` while it changes and
 * one `change` when a change is kept, carrying the worked-out number. A disabled or read-only field neither drags nor
 * steps.
 */
export function scrub(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('.cz-scrub-input');
  const handle = root.querySelector<HTMLElement>('.cz-scrub-handle');
  if (!input) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  // Everything the field writes on the page goes back as it was when it is undone.
  const t = track(signal);
  t.attr(input, 'role', 'spinbutton');
  t.attr(input, 'inputmode', 'decimal');
  t.attr(input, 'autocomplete', 'off');
  t.attr(input, 'spellcheck', 'false');
  // The limits and the step, from data-min, data-max and data-step on the input, or its own min, max and step.
  const read = (own: string | undefined, name: 'min' | 'max' | 'step', fallback: number): number => {
    const raw = own ?? input.getAttribute(name) ?? '';
    const value = raw.trim() === '' ? Number.NaN : Number(raw);
    return Number.isFinite(value) ? value : fallback;
  };
  let min = Number.NEGATIVE_INFINITY;
  let max = Number.POSITIVE_INFINITY;
  let step = 1;
  let bounded = false;
  const limits = (): void => {
    min = read(input.dataset.min, 'min', Number.NEGATIVE_INFINITY);
    max = read(input.dataset.max, 'max', Number.POSITIVE_INFINITY);
    const asked = read(input.dataset.step, 'step', 1);
    step = asked > 0 ? asked : 1;
    bounded = Number.isFinite(min) && Number.isFinite(max) && max > min;
    t.attr(root, 'data-bounded', bounded ? '' : null);
    t.attr(input, 'aria-valuemin', Number.isFinite(min) ? String(min) : null);
    t.attr(input, 'aria-valuemax', Number.isFinite(max) ? String(max) : null);
  };
  limits();
  if (handle && !handle.hasAttribute('aria-hidden')) t.attr(handle, 'aria-hidden', 'true');
  const locked = (): boolean => input.disabled || input.readOnly;

  const clamp = (value: number): number => Math.min(max, Math.max(min, value));
  const typed = (): number | null => sum(input.value, localeOf(input) ?? navigator.language);
  let kept = typed() ?? (Number.isFinite(min) ? min : 0);
  // The prototype's own setter, so a framework that watches the property (React's onChange) still hears the change.
  const write = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  const mark = (value: number): void => {
    if (bounded) t.style(root, '--cz-scrub-at', String((value - min) / (max - min)));
  };
  const show = (value: number, precision = step): void => {
    write?.call(input, formatNumber(value, precision));
    t.attr(input, 'aria-valuenow', input.value);
    mark(value);
  };
  show(kept);
  // Limits the page moves later count from the next change; what is being typed stays as it is.
  const changed = new MutationObserver(() => {
    limits();
    mark(kept);
  });
  changed.observe(input, { attributeFilter: ['data-min', 'data-max', 'data-step', 'min', 'max', 'step'] });
  const fire = (type: 'input' | 'change'): void => {
    input.dispatchEvent(new Event(type, { bubbles: true }));
  };
  const keep = (value: number, precision = step): void => {
    const next = clamp(value);
    show(next, precision);
    if (next !== kept) {
      kept = next;
      fire('change');
    }
  };
  /** The number slides in from the side it moved toward. */
  const nudge = (up: boolean): void => {
    if (calm(root)) return;
    const { duration, easing } = springEasing(SPRING.snappy);
    input.animate(
      [
        { translate: `0 ${up ? 5 : -5}px`, opacity: 0.4 },
        { translate: '0 0', opacity: 1 },
      ],
      { duration, easing },
    );
  };

  const lean = new Spring(0, {
    config: SPRING.lively,
    onUpdate: (value) => t.style(root, 'translate', value ? `${value}px 0` : null),
  });
  // A drag in progress lets go when the field is undone: its listeners go, and the pointer is released.
  let letGo = (): void => {};

  handle?.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || locked()) return;
      event.preventDefault();
      letGo();
      const drag = new AbortController();
      const options = { signal: drag.signal };
      let raw = kept;
      let moved = 0;
      let lastX = event.clientX;
      // A finger scrubs once it has gone sideways; one heading up or down is the page's, to scroll.
      const start = { x: event.clientX, y: event.clientY };
      let scrubbing = event.pointerType !== 'touch';
      const pinned = (): boolean => document.pointerLockElement === handle;
      // Only a mouse is held in place; a finger or a pen stays where it is on the screen anyway.
      if (event.pointerType === 'mouse') {
        try {
          const request = handle.requestPointerLock?.() as unknown;
          if (request instanceof Promise) request.catch(() => {});
        } catch {}
      }
      capture(handle, event.pointerId);
      t.attr(root, 'data-scrubbing', '');
      const release = (): void => {
        drag.abort();
        if (pinned()) document.exitPointerLock();
        if (handle.hasPointerCapture?.(event.pointerId)) handle.releasePointerCapture(event.pointerId);
        t.attr(root, 'data-scrubbing', null);
        letGo = () => {};
      };
      letGo = release;
      const move = (moving: PointerEvent): void => {
        if (!scrubbing) {
          const across = moving.clientX - start.x;
          const along = moving.clientY - start.y;
          if (Math.hypot(across, along) < 6 || Math.abs(across) <= Math.abs(along)) return;
          scrubbing = true;
          lastX = moving.clientX;
          return;
        }
        // Locked, the pointer stays put and only movementX moves; some engines report it as 0, so the position counts too.
        const dx = pinned() && moving.movementX !== 0 ? moving.movementX : moving.clientX - lastX;
        lastX = moving.clientX;
        if (dx === 0) return;
        moved += Math.abs(dx);
        const scale = moving.shiftKey ? 10 : moving.altKey ? 0.1 : 1;
        const fine = step * (moving.altKey ? 0.1 : 1);
        // Quick moves go further per pixel, up to three times as far.
        const speed = 1 + Math.min(Math.abs(dx), 20) / 10;
        raw += dx * step * scale * speed;
        const value = clamp(Math.round(raw / fine) * fine);
        const over = (raw - clamp(raw)) / step;
        lean.jump(Math.sign(over) * GIVE * (1 - Math.exp(-Math.abs(over) / 40)));
        if (formatNumber(value, fine) !== input.value) {
          show(value, fine);
          fire('input');
        }
      };
      // A press with no drag puts the caret in the field. A press the page takes back, to scroll or for the system,
      // leaves the number as it was, and whoever listens hears that it went back.
      const end = (done: PointerEvent): void => {
        release();
        lean.to(0);
        if (done.type === 'pointercancel') {
          const was = input.value;
          show(kept);
          if (input.value !== was) fire('input');
          return;
        }
        if (moved < 2) {
          input.focus();
          input.select();
          return;
        }
        keep(typed() ?? kept, 0.0001);
      };
      handle.addEventListener('pointermove', move, options);
      handle.addEventListener('pointerup', end, options);
      handle.addEventListener('pointercancel', end, options);
    },
    { signal },
  );

  input.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      // A read-only field is read, not changed: its keys only move the caret.
      if (locked()) return;
      const scale = event.shiftKey ? 10 : event.altKey ? 0.1 : 1;
      let next: number | null = null;
      if (event.key === 'ArrowUp') next = (typed() ?? kept) + step * scale;
      else if (event.key === 'ArrowDown') next = (typed() ?? kept) - step * scale;
      else if (event.key === 'PageUp') next = (typed() ?? kept) + step * 10;
      else if (event.key === 'PageDown') next = (typed() ?? kept) - step * 10;
      else if (event.key === 'Home' && Number.isFinite(min) && event.ctrlKey) next = min;
      else if (event.key === 'End' && Number.isFinite(max) && event.ctrlKey) next = max;
      else if (event.key === 'Enter') {
        event.preventDefault();
        const value = typed();
        if (value === null) t.attr(input, 'aria-invalid', 'true');
        else {
          t.attr(input, 'aria-invalid', null);
          keep(value);
          input.select();
        }
        return;
      } else if (event.key === 'Escape') {
        t.attr(input, 'aria-invalid', null);
        show(kept);
        input.blur();
        return;
      }
      if (next === null) return;
      event.preventDefault();
      const before = kept;
      const fine = step * (event.altKey ? 0.1 : 1);
      const value = clamp(Math.round(next / fine) * fine);
      show(value, fine);
      fire('input');
      keep(value, fine);
      if (value !== before) nudge(value > before);
      else if (!calm(root)) {
        // At a limit the field leans a little the way you pushed.
        lean.jump((next > value ? 1 : -1) * GIVE * 0.5);
        lean.to(0);
      }
    },
    { signal },
  );
  // The browser's own change carries what was typed, such as 5+5, before the field works it out: the field sends its
  // own change instead, once, with the number it keeps.
  input.addEventListener(
    'change',
    (event) => {
      if (event.isTrusted) event.stopImmediatePropagation();
    },
    { capture: true, signal },
  );
  input.addEventListener(
    'blur',
    () => {
      const value = typed();
      t.attr(input, 'aria-invalid', null);
      if (value === null || locked()) show(kept);
      else keep(value);
    },
    { signal },
  );
  return () => {
    changed.disconnect();
    letGo();
    lean.stop();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-scrub', attach: scrub };
