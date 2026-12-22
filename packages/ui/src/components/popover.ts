import { type Align, follow, noop, openerOf, origin, placeBelow, type Side, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** The room a popover asks for under its trigger before it grows upward instead, in pixels. */
const ROOM = 260;

/** The side of its trigger a popover opens on: `data-side="above"`, else below. */
const sideOf = (popover: HTMLElement): Side => (popover.dataset.side === 'above' ? 'above' : 'below');

/** The edge of its trigger a popover lines up with: `data-align="center"` or `"end"`, else its start. */
const alignOf = (popover: HTMLElement): Align => {
  const align = popover.dataset.align;
  return align === 'center' || align === 'end' ? align : 'start';
};

/** True for a popover something else places: a context menu at the pointer, a colour field's picker beside it. */
const placedElsewhere = (popover: HTMLElement): boolean => 'at' in popover.dataset || 'placed' in popover.dataset;

/**
 * A popover grows out of the side of its trigger and settles its children one after another. Its trigger shows
 * `data-open` while it is open, so a chevron can turn. It opens below its trigger, or above it with `data-side="above"`,
 * flipping where there is no room, and lines up with the trigger's start, or its centre or end with `data-align`.
 * Where CSS anchor positioning is missing, script keeps it there as the page scrolls. A popover marked `data-placed` is
 * left to the part that places it.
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
      const trigger = openerOf(root);
      if (trigger && !('at' in root.dataset)) {
        t.style(root, '--cz-origin', origin(trigger, ROOM, sideOf(root), alignOf(root)));
      }
    },
    { signal },
  );
  root.addEventListener(
    'toggle',
    (event) => {
      const open = (event as ToggleEvent).newState === 'open';
      const trigger = openerOf(root);
      if (trigger) t.attr(trigger, 'data-open', open ? '' : null);
      unfollow();
      unfollow = noop;
      if (!open || !trigger || placedElsewhere(root)) return;
      unfollow = follow(trigger, root, (target, panel) =>
        placeBelow(target, panel, { side: sideOf(root), align: alignOf(root) }),
      );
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
