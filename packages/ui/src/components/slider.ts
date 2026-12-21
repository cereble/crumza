import { noop, track } from '../lib/dom.ts';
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
  const controller = new AbortController();
  const { signal } = controller;
  // Everything the slider writes on the page goes back as it was when it is undone.
  const t = track(signal);
  const bubble = wrap.querySelector<HTMLElement>('.cz-slider-bubble');
  if (bubble) t.attr(bubble, 'aria-hidden', 'true');
  const words = bubble?.textContent ?? null;
  const set = (): void => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    t.style(wrap, '--cz-value', String((Number(input.value) - min) / (max - min || 1)));
    if (bubble) bubble.textContent = input.value;
  };
  let off = 0;
  let resetting = 0;
  const on = (): void => {
    window.clearTimeout(off);
    t.attr(wrap, 'data-active', '');
  };
  const later = (): void => {
    window.clearTimeout(off);
    off = window.setTimeout(() => t.attr(wrap, 'data-active', null), 600);
  };
  input.addEventListener('input', set, { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(set);
    },
    { signal },
  );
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
    window.clearTimeout(off);
    window.clearTimeout(resetting);
    finger();
    controller.abort();
    if (bubble && words !== null) bubble.textContent = words;
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-slider-wrap', attach: slider };
