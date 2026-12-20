import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { menuBehavior } from './menu-core.ts';

export type { MenuSelectDetail } from './menu-core.ts';

/**
 * A menu (`[role=menu]` popover of rows): one plate under the pointer and the arrow keys, Home, End and typing a
 * row's first letters. Rows may be plain (`menuitem`), checks (`menuitemcheckbox`) or radios (`menuitemradio`, one
 * per `[role=group]`). A row in a `.cz-menu-sub` opens the menu after it, beside the row: on hover, with the
 * arrow toward it, Enter or Space; the arrow back or Escape closes it. Hover waits while the pointer heads for an
 * open submenu, so crossing other rows on the way does not close it. Choosing a row closes the whole chain (a check
 * or radio row keeps it open with `data-keep-open`) and fires `cz:select` with a `MenuSelectDetail`.
 */
export function menu(root: HTMLElement): Disposer {
  return menuBehavior(root);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-menu', attach: menu };
