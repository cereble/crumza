import { follow, noop, placeBelow, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

type Side = 'below' | 'above';
type Align = 'start' | 'center' | 'end';

/** The side of its trigger a popover opens on: `data-side="above"`, else below. */
const sideOf = (popover: HTMLElement): Side => (popover.dataset.side === 'above' ? 'above' : 'below');

/** The edge of its trigger a popover lines up with: `data-align="center"` or `"end"`, else its start. */
const alignOf = (popover: HTMLElement): Align => {
  const align = popover.dataset.align;
  return align === 'center' || align === 'end' ? align : 'start';
};

/** The corner it grows from: top or bottom by the side it opens on where there is room, and the edge it lines up with. */
function originOf(trigger: Element, side: Side, align: Align): string {
  const rect = trigger.getBoundingClientRect();
  const below = side === 'below' ? rect.bottom + 260 < innerHeight : rect.top - 260 < 0;
  const start = rtl(trigger) ? 'right' : 'left';
  const end = rtl(trigger) ? 'left' : 'right';
  return `${below ? 'top' : 'bottom'} ${align === 'center' ? 'center' : align === 'end' ? end : start}`;
}

/** The inline styles script placement writes where CSS anchor positioning is missing. */
const PLACED = ['position', 'margin', 'top', 'left'] as const;

const opener = (popover: HTMLElement): HTMLElement | null =>
  popover.id ? document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(popover.id)}"]`) : null;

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
      const trigger = opener(root);
      if (trigger && !('at' in root.dataset)) {
        t.style(root, '--cz-origin', originOf(trigger, sideOf(root), alignOf(root)));
      }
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
