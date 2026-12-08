import { noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { countTo } from '../lib/motion/effects.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** A stat counts up to its `data-value` and draws its sparkline the first time it comes into view. */
export function stat(root: HTMLElement): Disposer {
  const value = root.querySelector<HTMLElement>('.cz-stat-value');
  const target = Number.parseFloat(value?.dataset.value ?? '');
  const prefix = value?.dataset.prefix ?? '';
  const suffix = value?.dataset.suffix ?? '';
  // Decimal places, 0 to 20 as number formatting allows; anything else reads as whole numbers.
  const asked = Number.parseInt(value?.dataset.places ?? '0', 10);
  const places = Number.isInteger(asked) ? Math.min(20, Math.max(0, asked)) : 0;
  const format = (n: number): string =>
    `${prefix}${n.toLocaleString(undefined, { minimumFractionDigits: places, maximumFractionDigits: places })}${suffix}`;
  let stopCount: Disposer = noop;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      root.dataset.shown = '';
      if (value && Number.isFinite(target)) stopCount = countTo(value, target, { from: 0, format });
    },
    { threshold: 0.5 },
  );
  observer.observe(root);
  return () => {
    observer.disconnect();
    stopCount();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-stat', attach: stat };
