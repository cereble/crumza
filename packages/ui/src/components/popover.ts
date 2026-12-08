import { origin, placeBelow } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

const opener = (popover: HTMLElement): HTMLElement | null =>
  popover.id ? document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(popover.id)}"]`) : null;

/**
 * A popover grows out of the side of its trigger and settles its children one after another. Its trigger shows
 * `data-open` while it is open, so a chevron can turn.
 */
export function popover(root: HTMLElement): Disposer {
  [...root.children].forEach((child, i) => {
    if (child instanceof HTMLElement && !child.classList.contains('cz-glide')) {
      child.style.setProperty('--cz-index', String(i));
    }
  });
  const trigger = opener(root);
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open' || !trigger || 'at' in root.dataset) return;
      root.style.setProperty('--cz-origin', origin(trigger, 260));
    },
    { signal },
  );
  root.addEventListener(
    'toggle',
    (event) => {
      const open = (event as ToggleEvent).newState === 'open';
      trigger?.toggleAttribute('data-open', open);
      if (open && trigger && !('at' in root.dataset)) placeBelow(trigger, root);
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-popover', attach: popover };
