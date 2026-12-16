import { anchor, closest, composing, placeBelow, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { rowsOf, topMenu } from './menu.ts';

const menuOf = (item: Element): HTMLElement | null => {
  const id = item.getAttribute('popovertarget');
  return id ? document.getElementById(id) : null;
};

/**
 * A menu bar (`[role=menubar]` of `.cz-menubar-item` buttons, each naming its menu with `popovertarget`). One name
 * is a Tab stop; the arrows move along the bar, and Down, Enter or Space opens a menu with focus on its first row.
 * Once a menu is open, resting on another name or pressing the arrows inside a menu moves to the next one, and the
 * open menu morphs into it rather than closing and opening. Escape closes the menu and goes back to its name.
 */
export function menubar(root: HTMLElement): Disposer {
  const items = (): HTMLElement[] =>
    [...root.querySelectorAll<HTMLElement>('.cz-menubar-item')].filter((item) => !item.matches(':disabled'));
  let active: HTMLElement | null = null;
  const plate = glide(root, { items: '.cz-menubar-item', selected: () => active, hover: true });
  const controller = new AbortController();
  const { signal } = controller;

  const rove = (to: HTMLElement | undefined): void => {
    for (const item of items()) item.tabIndex = item === to ? 0 : -1;
  };
  rove(items()[0]);
  for (const item of items()) {
    item.setAttribute('aria-haspopup', 'menu');
    item.setAttribute('aria-expanded', 'false');
  }

  /** Opens an item's menu; with another open, that one morphs into it. */
  const open = (item: HTMLElement, focus: 'first' | 'last' | 'menu'): void => {
    const menu = menuOf(item);
    if (!menu) return;
    const before = active && active !== item ? menuOf(active) : null;
    const from = before?.matches(':popover-open') ? before.getBoundingClientRect() : null;
    if (before && active) {
      before.dataset.instant = '';
      active.setAttribute('aria-expanded', 'false');
      if (before.matches(':popover-open')) before.hidePopover();
    }
    active = item;
    item.setAttribute('aria-expanded', 'true');
    rove(item);
    plate.select();
    if (!menu.matches(':popover-open')) {
      anchor(item, menu);
      const morph = from !== null && !calm(menu);
      if (morph) menu.dataset.morph = '';
      menu.showPopover();
      placeBelow(item, menu);
      if (morph && from) {
        const to = menu.getBoundingClientRect();
        const { duration, easing } = springEasing(SPRING.smooth);
        menu
          .animate(
            [
              {
                translate: `${from.left - to.left}px ${from.top - to.top}px`,
                width: `${from.width}px`,
                height: `${from.height}px`,
              },
              { translate: '0px 0px', width: `${to.width}px`, height: `${to.height}px` },
            ],
            { duration, easing },
          )
          .finished.catch(() => {})
          .finally(() => delete menu.dataset.morph);
      }
    }
    const rows = rowsOf(menu);
    if (focus === 'first') rows[0]?.focus();
    else if (focus === 'last') rows.at(-1)?.focus();
    else {
      if (!menu.hasAttribute('tabindex')) menu.tabIndex = -1;
      menu.focus({ preventScroll: true });
    }
  };

  // A menu that closes on its own (Escape, a click outside, a choice) gives focus back to its name if focus was in
  // it or lost; one closing because the bar moved on just clears its mark.
  for (const item of items()) {
    const menu = menuOf(item);
    menu?.addEventListener(
      'toggle',
      (event) => {
        if ((event as ToggleEvent).newState !== 'closed') return;
        delete menu.dataset.instant;
        if (active !== item) return;
        active = null;
        item.setAttribute('aria-expanded', 'false');
        plate.select();
        const focus = document.activeElement;
        if (focus === null || focus === document.body || menu.contains(focus)) item.focus({ preventScroll: true });
      },
      { signal },
    );
  }

  root.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, '.cz-menubar-item');
      if (!item || !root.contains(item)) return;
      event.preventDefault();
      const menu = menuOf(item);
      if (active === item && menu?.matches(':popover-open')) menu.hidePopover();
      else open(item, event.detail === 0 ? 'first' : 'menu');
    },
    { signal },
  );
  // Resting on another name moves the menu along; a finger only taps, and its tap moves it.
  root.addEventListener(
    'pointerover',
    (event) => {
      if (event.pointerType === 'touch') return;
      const item = closest(event.target, '.cz-menubar-item');
      if (item && active && item !== active && root.contains(item)) open(item, 'menu');
    },
    { signal },
  );

  const step = (from: HTMLElement, by: number): HTMLElement | undefined => {
    const list = items();
    const index = list.indexOf(from);
    return list[(index + by + list.length) % list.length];
  };
  const sideways = (event: KeyboardEvent): number =>
    event.key === 'ArrowRight' ? (rtl(root) ? -1 : 1) : event.key === 'ArrowLeft' ? (rtl(root) ? 1 : -1) : 0;

  root.addEventListener(
    'keydown',
    (event) => {
      const item = closest(event.target, '.cz-menubar-item');
      if (!item || composing(event)) return;
      const by = sideways(event);
      let next: HTMLElement | undefined;
      if (by !== 0) next = step(item, by);
      else if (event.key === 'Home') next = items()[0];
      else if (event.key === 'End') next = items().at(-1);
      else if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(item, 'first');
        return;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        open(item, 'last');
        return;
      }
      if (!next) return;
      event.preventDefault();
      rove(next);
      if (active) open(next, 'first');
      else next.focus();
    },
    { signal },
  );

  // Inside an open menu, the arrows sideways move to the next menu unless the menu used them (a submenu).
  document.addEventListener(
    'keydown',
    (event) => {
      if (!active || event.defaultPrevented || composing(event)) return;
      const inside = closest(event.target, '.cz-menu');
      if (!inside || topMenu(inside) !== menuOf(active)) return;
      const by = sideways(event);
      if (by === 0) return;
      const next = step(active, by);
      if (!next) return;
      event.preventDefault();
      open(next, 'first');
    },
    { signal },
  );

  return () => {
    controller.abort();
    plate.destroy();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-menubar', attach: menubar };
