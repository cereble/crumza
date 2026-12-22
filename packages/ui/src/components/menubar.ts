import { anchor, closest, follow, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { menuBehavior, menubarKey, menubarSideways, rowsOf, topMenu } from './menu-core.ts';

const ITEM = '.cz-menubar-item';

const menuOf = (item: Element): HTMLElement | null => {
  const id = item.getAttribute('popovertarget');
  return id ? document.getElementById(id) : null;
};

/**
 * A menu bar (`[role=menubar]` of `.cz-menubar-item` buttons, each naming its menu with `popovertarget`). One name
 * is a Tab stop; the arrows move along the bar, and Down, Enter or Space opens a menu with focus on its first row.
 * Once a menu is open, resting on another name or pressing the arrows inside a menu moves to the next one, and the
 * open menu morphs into it rather than closing and opening. Escape closes the menu and goes back to its name. The bar
 * wires each menu as it opens, so its menus work in a React project too, and names added later work as the others.
 */
export function menubar(root: HTMLElement): Disposer {
  const items = (): HTMLElement[] =>
    [...root.querySelectorAll<HTMLElement>(ITEM)].filter((item) => !item.matches(':disabled'));
  let active: HTMLElement | null = null;
  const plate = glide(root, { items: ITEM, selected: () => active, hover: true });
  const controller = new AbortController();
  const { signal } = controller;
  const t = track();
  const menus = new Map<HTMLElement, Disposer>();
  const anchored = new Map<HTMLElement, Disposer>();
  // Where CSS anchor positioning is missing, an open menu is kept under its name as the page scrolls, until it closes.
  const following = new Map<HTMLElement, Disposer>();
  const unfollow = (menu: HTMLElement): void => {
    following.get(menu)?.();
    following.delete(menu);
  };

  const rove = (to: HTMLElement | undefined): void => {
    for (const item of items()) t.attr(item, 'tabindex', item === to ? '0' : '-1');
  };
  // Names, the ones added later too, say they open a menu; one of them is the Tab stop.
  const prepared = new WeakSet<Element>();
  const prepare = (): void => {
    for (const item of root.querySelectorAll<HTMLElement>(ITEM)) {
      if (prepared.has(item)) continue;
      prepared.add(item);
      t.attr(item, 'aria-haspopup', 'menu');
      t.attr(item, 'aria-expanded', String(item === active));
    }
    const list = items();
    rove(list.find((item) => item.getAttribute('tabindex') === '0') ?? list[0]);
  };
  prepare();
  const watcher = new MutationObserver(prepare);
  watcher.observe(root, { childList: true, subtree: true });

  /** Wires a menu and the submenus in it, once, as the page's enhance() would. */
  const wire = (menu: HTMLElement): void => {
    for (const each of [menu, ...menu.querySelectorAll<HTMLElement>('.cz-menu')]) {
      if (!menus.has(each)) menus.set(each, menuBehavior(each));
    }
  };

  /** Opens an item's menu; with another open, that one morphs into it. */
  const open = (item: HTMLElement, focus: 'first' | 'last' | 'menu'): void => {
    const menu = menuOf(item);
    if (!menu) return;
    wire(menu);
    const before = active && active !== item ? menuOf(active) : null;
    const from = before?.matches(':popover-open') ? before.getBoundingClientRect() : null;
    if (before && active) {
      t.attr(before, 'data-instant', '');
      t.attr(active, 'aria-expanded', 'false');
      if (before.matches(':popover-open')) before.hidePopover();
    }
    active = item;
    t.attr(item, 'aria-expanded', 'true');
    rove(item);
    plate.select();
    if (!menu.matches(':popover-open')) {
      if (!anchored.has(menu)) anchored.set(menu, anchor(item, menu));
      const morph = from !== null && !calm(menu);
      if (morph) menu.dataset.morph = '';
      // The bar moves focus itself, so the menu does not move it again as it opens.
      menu.dataset.quiet = '';
      menu.showPopover();
      unfollow(menu);
      following.set(menu, follow(item, menu));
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
      if (!menu.hasAttribute('tabindex')) t.attr(menu, 'tabindex', '-1');
      menu.focus({ preventScroll: true });
    }
  };

  // A menu that closes on its own (Escape, a click outside, a choice) gives focus back to its name if focus was in
  // it or lost; one closing because the bar moved on just clears its mark. Heard on the page, so menus named by
  // names added later are heard too.
  document.addEventListener(
    'toggle',
    (event) => {
      const menu = event.target;
      if (!(menu instanceof HTMLElement) || (event as ToggleEvent).newState !== 'closed') return;
      const item = [...root.querySelectorAll<HTMLElement>(ITEM)].find((each) => menuOf(each) === menu);
      if (!item) return;
      unfollow(menu);
      t.attr(menu, 'data-instant', null);
      if (active !== item) return;
      active = null;
      t.attr(item, 'aria-expanded', 'false');
      plate.select();
      const focus = document.activeElement;
      if (focus === null || focus === document.body || menu.contains(focus)) item.focus({ preventScroll: true });
    },
    { capture: true, signal },
  );

  root.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, ITEM);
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
      const item = closest(event.target, ITEM);
      if (item && active && item !== active && root.contains(item)) open(item, 'menu');
    },
    { signal },
  );

  root.addEventListener(
    'keydown',
    (event) => {
      const item = closest(event.target, ITEM);
      if (!item || !root.contains(item) || composing(event)) return;
      const list = items();
      const step = menubarKey(event, list.indexOf(item), list.length, rtl(root));
      if (!step) return;
      event.preventDefault();
      if (step.kind === 'open') {
        open(item, step.focus);
        return;
      }
      const next = list[step.index];
      if (!next) return;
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
      const list = items();
      const to = menubarSideways(event.key, list.indexOf(active), list.length, rtl(root));
      const next = to === null ? undefined : list[to];
      if (!next) return;
      event.preventDefault();
      open(next, 'first');
    },
    { signal },
  );

  return () => {
    controller.abort();
    watcher.disconnect();
    // A menu left open would stay open with nothing to bring focus back; it closes with the bar.
    const menu = active ? menuOf(active) : null;
    if (menu?.matches(':popover-open')) menu.hidePopover();
    active = null;
    for (const undo of menus.values()) undo();
    menus.clear();
    for (const undo of anchored.values()) undo();
    anchored.clear();
    for (const stop of following.values()) stop();
    following.clear();
    plate.destroy();
    t();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-menubar', attach: menubar };
