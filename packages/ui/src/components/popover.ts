import { follow, noop, origin, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** The inline styles script placement writes where CSS anchor positioning is missing. */
const PLACED = ['position', 'margin', 'top', 'left'] as const;

const opener = (popover: HTMLElement): HTMLElement | null =>
  popover.id ? document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(popover.id)}"]`) : null;

/** True for a popover something else places: a context menu at the pointer, a colour field's picker beside it. */
const placedElsewhere = (popover: HTMLElement): boolean => 'at' in popover.dataset || 'placed' in popover.dataset;

/**
 * A popover grows out of the side of its trigger and settles its children one after another. Its trigger shows
 * `data-open` while it is open, so a chevron can turn. Where CSS anchor positioning is missing, script keeps it
 * under its trigger, or above it where there is no room, as the page scrolls. A popover marked `data-placed` is left
 * to the part that places it.
 */
export function popover(root: HTMLElement): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  let unfollow: Disposer = noop;
  // Children settle in their order at each opening, so ones added since take their place too.
  const number = (): void => {
    [...root.children].forEach((child, i) => {
      if (child instanceof HTMLElement && !child.classList.contains('cz-glide'))
        t.style(child, '--cz-index', String(i));
    });
  };
  number();
  root.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') return;
      number();
      const trigger = opener(root);
      if (trigger && !('at' in root.dataset)) t.style(root, '--cz-origin', origin(trigger, 260));
    },
    { signal },
  );
  root.addEventListener(
    'toggle',
    (event) => {
      const open = (event as ToggleEvent).newState === 'open';
      const trigger = opener(root);
      if (trigger) t.attr(trigger, 'data-open', open ? '' : null);
      unfollow();
      unfollow = noop;
      if (!open || !trigger || placedElsewhere(root)) return;
      // Script placement writes these on the popover; noting them first puts them back on dispose.
      for (const property of PLACED) t.style(root, property, root.style.getPropertyValue(property) || null);
      unfollow = follow(trigger, root);
    },
    { signal },
  );
  return () => {
    unfollow();
    // An open popover goes with its wiring: nothing would place it or mark its trigger any more.
    if (root.matches(':popover-open')) root.hidePopover();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-popover', attach: popover };
