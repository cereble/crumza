import { localeOf, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { countTo } from '../lib/motion/effects.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { formatStat } from './stat-format.ts';

/**
 * A stat counts up to its `data-value` and draws its sparkline the first time it comes into view, writing the number in
 * the page's language (the nearest `lang`). The markup holds the real number, which a page without script and a
 * screen reader get: while the count waits at zero for the stat to come into view, the digits are hidden from
 * assistive technology and the real number stands in for them, out of sight. Once it counts, the markup is as it was.
 */
export function stat(root: HTMLElement): Disposer {
  const value = root.querySelector<HTMLElement>('.cz-stat-value');
  const target = Number.parseFloat(value?.dataset.value ?? '');
  const controller = new AbortController();
  const t = track(controller.signal);
  const options = {
    prefix: value?.dataset.prefix ?? '',
    suffix: value?.dataset.suffix ?? '',
    places: Number.parseInt(value?.dataset.places ?? '0', 10),
    locale: localeOf(root),
  };
  const format = (n: number): string => formatStat(n, options);
  const counts = value !== null && Number.isFinite(target) && !calm(root);
  const written = value?.textContent ?? '';
  const hidden = value?.getAttribute('aria-hidden') ?? null;
  let words: HTMLElement | null = null;
  if (value && counts) {
    words = document.createElement('span');
    words.className = 'cz-sr';
    words.textContent = format(target);
    value.before(t.made(words));
    t.attr(value, 'aria-hidden', 'true');
    value.textContent = format(0);
  }
  // The count is under way, so the digits speak for themselves again.
  const counting = (): void => {
    words?.remove();
    if (value) t.attr(value, 'aria-hidden', hidden);
  };
  let stopCount: Disposer = noop;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      t.attr(root, 'data-shown', '');
      if (!value || !counts) return;
      counting();
      stopCount = countTo(value, target, { from: 0, format });
    },
    { threshold: 0.5 },
  );
  observer.observe(root);
  return () => {
    observer.disconnect();
    stopCount();
    if (value && value.textContent !== written) value.textContent = written;
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-stat', attach: stat };
