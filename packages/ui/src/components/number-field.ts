import { noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll, shake } from '../lib/motion/effects.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';

const decimals = (step: number): number => (String(step).split('.')[1] ?? '').length;

/**
 * A number field: steppers repeat while held, faster the longer they are held; arrow keys step and Shift steps by
 * ten. The visible value rolls to the next number; at a limit the field shakes and that stepper rests. An emptied
 * field stays empty, so a required one can hold the form back.
 */
export function numberField(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('input');
  if (!input) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  // What the field writes on the page goes back as it was when it is undone.
  const t = track(signal);
  const down = root.querySelector<HTMLButtonElement>('[data-step="down"]');
  const up = root.querySelector<HTMLButtonElement>('[data-step="up"]');
  const number = (value: string, fallback: number): number => {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };
  // The limits and the step are read at each use, so ones the page changes later count.
  const min = (): number => number(input.min, Number.NEGATIVE_INFINITY);
  const max = (): number => number(input.max, Number.POSITIVE_INFINITY);
  const step = (): number => number(input.step, 1);
  const read = (): number => number(input.value, 0);
  const clamp = (value: number): number => Math.min(max(), Math.max(min(), value));
  // A value that rounds to zero is written as zero, never -0.
  const format = (value: number): string => {
    const text = value.toFixed(decimals(step()));
    return Number(text) === 0 ? text.replace('-', '') : text;
  };
  // A disabled or read-only field keeps both steps off; otherwise each step is off at its own limit.
  const locked = (): boolean => input.disabled || input.readOnly;
  const sync = (): void => {
    const value = read();
    if (down) t.attr(down, 'disabled', locked() || value <= min() ? '' : null);
    if (up) t.attr(up, 'disabled', locked() || value >= max() ? '' : null);
  };

  let shown: HTMLElement | null = null;
  let settle = 0;
  const show = (text: string): void => {
    if (calm(root)) {
      input.value = text;
      return;
    }
    if (!shown) {
      shown = document.createElement('span');
      shown.className = 'cz-number-roll';
      shown.setAttribute('aria-hidden', 'true');
      shown.textContent = input.value;
      root.append(shown);
    }
    t.attr(root, 'data-rolling', '');
    roll(shown, text);
    input.value = text;
    window.clearTimeout(settle);
    settle = window.setTimeout(land, 420);
  };
  // The rolling digits stand in for the field's own text, which stays hidden while they are there.
  function land(): void {
    t.attr(root, 'data-rolling', null);
    shown?.remove();
    shown = null;
  }
  const nudge = (direction: 1 | -1, times = 1): boolean => {
    if (locked()) return false;
    const current = read();
    const next = clamp(Number((current + direction * step() * times).toFixed(decimals(step()))));
    if (next === current) {
      void shake(root);
      return false;
    }
    show(format(next));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    sync();
    return true;
  };

  let repeat = 0;
  const stop = (): void => window.clearTimeout(repeat);
  const hold = (direction: 1 | -1, wait: number): void => {
    repeat = window.setTimeout(() => {
      if (nudge(direction)) hold(direction, Math.max(35, wait * 0.8));
    }, wait);
  };
  for (const [button, direction] of [
    [down, -1],
    [up, 1],
  ] as const) {
    if (!button) continue;
    button.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        // A finger is held by the stepper it pressed; let go, sliding off the stepper stops the repeat as a pointer does.
        if (event.pointerType === 'touch' && button.hasPointerCapture(event.pointerId)) {
          button.releasePointerCapture(event.pointerId);
        }
        stop();
        nudge(direction);
        hold(direction, 400);
      },
      { signal },
    );
    for (const type of ['pointerup', 'pointerleave', 'pointercancel'] as const) {
      button.addEventListener(type, stop, { signal });
    }
    button.addEventListener('click', (event) => event.detail === 0 && nudge(direction), { signal });
  }
  input.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      nudge(event.key === 'ArrowUp' ? 1 : -1, event.shiftKey ? 10 : 1);
    },
    { signal },
  );
  input.addEventListener('input', sync, { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  let resetting = 0;
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(sync);
    },
    { signal },
  );
  input.addEventListener(
    'blur',
    () => {
      // A typed value out of range is pulled back in on leaving, and the app hears about it like any other change. An
      // empty field stays empty: it has no number to pull in, and a required one must be able to say so.
      const fixed = input.value === '' ? '' : format(clamp(read()));
      if (fixed !== input.value) {
        input.value = fixed;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      sync();
    },
    { signal },
  );
  // Turning the field off or on later, or moving its limits, reaches the steps too.
  const switched = new MutationObserver(sync);
  switched.observe(input, { attributeFilter: ['disabled', 'readonly', 'min', 'max'] });
  sync();
  return () => {
    switched.disconnect();
    stop();
    window.clearTimeout(settle);
    window.clearTimeout(resetting);
    land();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-number', attach: numberField };
