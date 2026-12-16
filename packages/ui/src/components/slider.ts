import { noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { type Disposer, slideRange } from '../lib/motion/env.ts';

/**
 * A slider fills up to its thumb (through `--cz-value`, 0 to 1), and a value bubble rises while it is dragged or
 * moved with keys. The input already speaks its value, so the bubble is hidden from screen readers. On a touch screen a
 * finger anywhere along it drags the value, a swipe up or down scrolls the page and leaves the value alone, and a tap
 * puts the value where it tapped.
 */
export function slider(wrap: HTMLElement): Disposer {
  const input = wrap.querySelector<HTMLInputElement>('input[type="range"]');
  if (!input) return noop;
  const bubble = wrap.querySelector<HTMLElement>('.cz-slider-bubble');
  bubble?.setAttribute('aria-hidden', 'true');
  const set = (): void => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    wrap.style.setProperty('--cz-value', String((Number(input.value) - min) / (max - min || 1)));
    if (bubble) bubble.textContent = input.value;
  };
  let off = 0;
  const on = (): void => {
    window.clearTimeout(off);
    wrap.dataset.active = '';
  };
  const later = (): void => {
    window.clearTimeout(off);
    off = window.setTimeout(() => delete wrap.dataset.active, 600);
  };
  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener('input', set, { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  input.form?.addEventListener('reset', () => window.setTimeout(set), { signal });
  input.addEventListener('pointerdown', on, { signal });
  input.addEventListener('pointerup', later, { signal });
  input.addEventListener('pointercancel', later, { signal });
  input.addEventListener('lostpointercapture', later, { signal });
  input.addEventListener('blur', later, { signal });
  input.addEventListener(
    'keydown',
    () => {
      on();
      later();
    },
    { signal },
  );
  set();
  const finger = slideRange(wrap, input, { press: on, release: later });
  return () => {
    controller.abort();
    finger();
    window.clearTimeout(off);
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-slider-wrap', attach: slider };
