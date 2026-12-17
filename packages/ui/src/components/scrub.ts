import { composing } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring, springEasing } from '../lib/motion/spring.ts';

/**
 * Works out a typed sum such as `240/2`, `(12 + 4) * 3` or `-8`: numbers, + − × ÷ and brackets, nothing else.
 * Returns null for anything it cannot read.
 */
export function sum(text: string): number | null {
  const source = text.replace(/[×x]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
  let at = 0;
  const space = (): void => {
    while (source[at] === ' ') at += 1;
  };
  const number = (): number | null => {
    space();
    const match = /^\d*\.?\d+(?:e[+-]?\d+)?/i.exec(source.slice(at));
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
 * `change` when a change is kept, as a native field does.
 */
export function scrub(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('.cz-scrub-input');
  const handle = root.querySelector<HTMLElement>('.cz-scrub-handle');
  if (!input) return () => {};
  const read = (name: string): number | null => {
    const raw = input.dataset[name] ?? input.getAttribute(name);
    return raw === null || raw === undefined || raw === '' ? null : Number(raw);
  };
  const min = read('min') ?? Number.NEGATIVE_INFINITY;
  const max = read('max') ?? Number.POSITIVE_INFINITY;
  const step = read('step') ?? 1;
  const bounded = Number.isFinite(min) && Number.isFinite(max);
  root.toggleAttribute('data-bounded', bounded);
  input.setAttribute('role', 'spinbutton');
  input.inputMode = 'decimal';
  input.autocomplete = 'off';
  input.spellcheck = false;
  if (Number.isFinite(min)) input.setAttribute('aria-valuemin', String(min));
  if (Number.isFinite(max)) input.setAttribute('aria-valuemax', String(max));
  if (handle && !handle.hasAttribute('aria-hidden')) handle.setAttribute('aria-hidden', 'true');

  const clamp = (value: number): number => Math.min(max, Math.max(min, value));
  let kept = sum(input.value) ?? (Number.isFinite(min) ? min : 0);
  const show = (value: number, precision = step): void => {
    input.value = formatNumber(value, precision);
    input.setAttribute('aria-valuenow', input.value);
    if (bounded) root.style.setProperty('--cz-scrub-at', String((value - min) / (max - min)));
  };
  show(kept);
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
    onUpdate: (value) => {
      root.style.translate = value ? `${value}px 0` : '';
    },
  });
  const controller = new AbortController();
  const { signal } = controller;

  handle?.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || input.disabled || input.readOnly) return;
      event.preventDefault();
      let raw = kept;
      let moved = 0;
      let lastX = event.clientX;
      // A finger scrubs once it has gone sideways; one heading up or down is the page's, to scroll.
      const start = { x: event.clientX, y: event.clientY };
      let scrubbing = event.pointerType !== 'touch';
      const locked = (): boolean => document.pointerLockElement === handle;
      // Only a mouse is held in place; a finger or a pen stays where it is on the screen anyway.
      if (event.pointerType === 'mouse') {
        try {
          const request = handle.requestPointerLock?.() as unknown;
          if (request instanceof Promise) request.catch(() => {});
        } catch {}
      }
      capture(handle, event.pointerId);
      root.dataset.scrubbing = '';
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
        const dx = locked() && moving.movementX !== 0 ? moving.movementX : moving.clientX - lastX;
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
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', end);
        handle.removeEventListener('pointercancel', end);
        if (locked()) document.exitPointerLock();
        delete root.dataset.scrubbing;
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
        keep(sum(input.value) ?? kept, 0.0001);
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', end);
      handle.addEventListener('pointercancel', end);
    },
    { signal },
  );

  input.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      const scale = event.shiftKey ? 10 : event.altKey ? 0.1 : 1;
      let next: number | null = null;
      if (event.key === 'ArrowUp') next = (sum(input.value) ?? kept) + step * scale;
      else if (event.key === 'ArrowDown') next = (sum(input.value) ?? kept) - step * scale;
      else if (event.key === 'PageUp') next = (sum(input.value) ?? kept) + step * 10;
      else if (event.key === 'PageDown') next = (sum(input.value) ?? kept) - step * 10;
      else if (event.key === 'Home' && Number.isFinite(min) && event.ctrlKey) next = min;
      else if (event.key === 'End' && Number.isFinite(max) && event.ctrlKey) next = max;
      else if (event.key === 'Enter') {
        event.preventDefault();
        const typed = sum(input.value);
        if (typed === null) input.setAttribute('aria-invalid', 'true');
        else {
          input.removeAttribute('aria-invalid');
          keep(typed);
          input.select();
        }
        return;
      } else if (event.key === 'Escape') {
        input.removeAttribute('aria-invalid');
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
  input.addEventListener(
    'blur',
    () => {
      const typed = sum(input.value);
      input.removeAttribute('aria-invalid');
      if (typed === null) show(kept);
      else keep(typed);
    },
    { signal },
  );
  return () => {
    controller.abort();
    lean.stop();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-scrub', attach: scrub };
