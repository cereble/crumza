import { type Glide, glide } from '../lib/motion/glide.ts';

/*
 * What the app shell's plain HTML behaviour and its React components share: the side nav's states and where the choice
 * is kept, what an item is called, and the plate that rests on the current place.
 */

/** The side nav's two lasting states: open, or folded to a rail of icons. */
export type SidenavState = 'open' | 'rail';

/** Tablet widths, where the side nav starts as a rail until someone chooses otherwise. */
export const TABLET = '(min-width: 720px) and (max-width: 1023.98px)';

/** The items a tooltip names: only while the rail shows icons alone. */
export const RAIL_ITEMS =
  '.cz-app[data-cz-sidenav="rail"]:not([data-cz-peek]) > .cz-sidenav :is(.cz-nav-item, .cz-switcher)';

/** Reads a state from an attribute or from storage; anything else is none. */
export const parseState = (value: string | null | undefined): SidenavState | null =>
  value === 'open' || value === 'rail' ? value : null;

/** The choice kept under `key`, or null when nobody has chosen yet. */
export function recall(key: string): SidenavState | null {
  try {
    return parseState(localStorage.getItem(key));
  } catch {
    return null;
  }
}

/** Keeps the choice under `key`. */
export function remember(key: string, state: SidenavState): void {
  try {
    localStorage.setItem(key, state);
  } catch {
    // Private windows and blocked storage: the choice simply is not remembered.
  }
}

/** What an item is called in the rail's tooltip. */
export const itemName = (item: HTMLElement): string =>
  item.dataset.tip || item.querySelector('.cz-nav-label')?.textContent?.trim() || item.getAttribute('aria-label') || '';

/** True for a side nav item that shows in the rail: one with an icon. The others fold away there. */
export const inRail = (item: Element): boolean => item.querySelector(':scope > svg, :scope > .cz-avatar') !== null;

/** True while a menu opened from the side nav shows, which keeps the rail peeking. */
export const menuOpen = (sidenav: Element): boolean =>
  [...sidenav.querySelectorAll('[popovertarget]')].some(
    (button) => document.getElementById(button.getAttribute('popovertarget') ?? '')?.matches(':popover-open') ?? false,
  );

const CURRENT = '[aria-current]:not([aria-current="false"])';

/**
 * One plate that rests on the current place among `items` (`aria-current`, any value but "false"), follows the pointer
 * and glides to the next place the moment it becomes current, by a router or a render. Where places nest it rests on
 * the deepest one `shows` lets through.
 */
export function currentPlate(root: HTMLElement, items: string, shows: (item: Element) => boolean = () => true): Glide {
  const plate = glide(root, {
    items,
    selected: () => [...root.querySelectorAll(`${items}${CURRENT}`)].filter(shows).at(-1),
    hover: true,
  });
  const observer = new MutationObserver(() => plate.select());
  observer.observe(root, { subtree: true, attributeFilter: ['aria-current'] });
  return {
    ...plate,
    destroy: () => {
      observer.disconnect();
      plate.destroy();
    },
  };
}
