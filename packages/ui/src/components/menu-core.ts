import {
  anchor,
  closest,
  composing,
  emit,
  follow,
  labelOf,
  placeBeside,
  rtl,
  selectDetail,
  track,
  unplace,
} from '../lib/dom.ts';
import { byKeyboard, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { roveIndex } from '../lib/roving.ts';

/*
 * What every menu shares: the keys (one map, with tests, for the plain HTML menu, the React Menu and the menu bar), the
 * rows a menu holds, and the wiring of one menu, which the plain behaviour and the React component both run. The plain
 * HTML menu keeps its state in the markup; React keeps it in state and passes its own hooks.
 */

/** Every kind of row a menu holds. */
export const ROW = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** What `cz:select` carries from a menu: the row, its value and label, and for a check or radio row its new state. */
export interface MenuSelectDetail {
  readonly item: HTMLElement;
  readonly value: string;
  readonly label: string;
  readonly checked?: boolean;
}

/** How long a pause in typing starts the word again, in milliseconds. */
const PAUSE = 600;

/** Typing to jump: the word so far, and when its last letter came. */
export interface Search {
  readonly word: string;
  readonly at: number;
}

/** No word typed. */
export const NO_SEARCH: Search = { word: '', at: Number.NEGATIVE_INFINITY };

/** A key press as the menus read it. */
export interface MenuKeyPress {
  readonly key: string;
  readonly timeStamp: number;
  readonly metaKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly altKey?: boolean;
}

/** Where focus is and what is around it when a key comes. */
export interface MenuKeyContext {
  /** The focused row among the menu's rows, or -1 when the menu itself has focus. */
  readonly index: number;
  /** Each row's label, for typing to jump. */
  readonly labels: readonly string[];
  /** The focused row opens a submenu. */
  readonly submenu: boolean;
  /** The menu is a submenu. */
  readonly nested: boolean;
  readonly rtl: boolean;
  readonly search: Search;
}

/**
 * What a key does in a menu: move focus to a row, open the focused row's submenu, close this submenu, leave the whole
 * menu (Tab), or hold the key so the focused row is not pressed (Space while a search is under way).
 */
export type MenuStep =
  | { readonly kind: 'move'; readonly index: number }
  | { readonly kind: 'open' | 'back' | 'leave' | 'hold' };

/** The row a word lands on: from the focused row on (past it for a new word), the first label that starts with it. */
function findRow(labels: readonly string[], index: number, word: string): number {
  const from = index < 0 ? 0 : word.length === 1 ? index + 1 : index;
  for (let i = 0; i < labels.length; i++) {
    const at = (from + i) % labels.length;
    if (labels[at]?.toLowerCase().startsWith(word)) return at;
  }
  return -1;
}

/**
 * The menu's key map: the arrows down and up, Home and End move between rows; typing a row's first letters moves to
 * it; the arrow toward the end of the text, Enter or Space open a submenu and the arrow back closes one; Tab leaves.
 * Space typed while a search is under way joins the word. Returns the step (null leaves the key to the browser) and
 * the search after the key.
 */
export function menuKey(press: MenuKeyPress, context: MenuKeyContext): { step: MenuStep | null; search: Search } {
  const { key, timeStamp } = press;
  const { index, labels, search } = context;
  const searching = search.word !== '' && timeStamp - search.at <= PAUSE;
  const letter = key.length === 1 && !press.metaKey && !press.ctrlKey && !press.altKey;
  if (letter && (key !== ' ' || searching)) {
    const next: Search = { word: (searching ? search.word : '') + key, at: timeStamp };
    const found = findRow(labels, index, next.word.toLowerCase());
    const step: MenuStep | null = found >= 0 ? { kind: 'move', index: found } : key === ' ' ? { kind: 'hold' } : null;
    return { step, search: next };
  }
  const to = roveIndex(key, index, labels.length, { orientation: 'vertical' });
  if (to !== null) return { step: { kind: 'move', index: to }, search: NO_SEARCH };
  const forward = context.rtl ? 'ArrowLeft' : 'ArrowRight';
  const back = context.rtl ? 'ArrowRight' : 'ArrowLeft';
  let step: MenuStep | null = null;
  if ((key === forward || key === 'Enter' || key === ' ') && context.submenu) step = { kind: 'open' };
  else if (key === back && context.nested) step = { kind: 'back' };
  else if (key === 'Tab') step = { kind: 'leave' };
  return { step, search: NO_SEARCH };
}

/** What a key does on a menu bar's name: move along the bar, or open its menu with focus on the first or last row. */
export type MenubarStep =
  | { readonly kind: 'move'; readonly index: number }
  | { readonly kind: 'open'; readonly focus: 'first' | 'last' };

/** The menu bar's key map on its names: the sideways arrows (mirrored right to left), Home, End, Down, Up, Enter, Space. */
export function menubarKey(key: string, index: number, count: number, rtl: boolean): MenubarStep | null {
  const to = roveIndex(key, index, count, { orientation: 'horizontal', rtl });
  if (to !== null) return { kind: 'move', index: to };
  if (key === 'ArrowDown' || key === 'Enter' || key === ' ') return { kind: 'open', focus: 'first' };
  if (key === 'ArrowUp') return { kind: 'open', focus: 'last' };
  return null;
}

/** Inside an open menu of a bar: the name the sideways arrows move to, or null for any other key. */
export function menubarSideways(key: string, index: number, count: number, rtl: boolean): number | null {
  if (key !== 'ArrowLeft' && key !== 'ArrowRight') return null;
  return roveIndex(key, index, count, { orientation: 'horizontal', rtl });
}

/** A check row's state after it is chosen, or true for a radio row; undefined for a plain row. */
export function checkedAfter(role: string | null, checked: string | null): boolean | undefined {
  if (role === 'menuitemcheckbox') return checked !== 'true';
  return role === 'menuitemradio' ? true : undefined;
}

const unusable = (row: Element): boolean => row.matches(':disabled, [aria-disabled="true"]');

/** The rows of this menu itself, not of a submenu inside it, that can be used. */
export const rowsOf = (menu: HTMLElement): HTMLElement[] =>
  [...menu.querySelectorAll<HTMLElement>(ROW)].filter(
    (row) => row.parentElement?.closest('.cz-menu') === menu && !unusable(row),
  );

/** The submenu a row opens: the menu after it in its `.cz-menu-sub`. */
export const submenuOf = (row: Element | null): HTMLElement | null =>
  row?.parentElement?.matches('.cz-menu-sub')
    ? row.parentElement.querySelector<HTMLElement>(':scope > .cz-menu')
    : null;

/** The menu a menu sits in, if it is a submenu. */
const parentMenu = (menu: HTMLElement): HTMLElement | null =>
  menu.parentElement?.closest<HTMLElement>('.cz-menu') ?? null;

/** The outermost menu of a chain of submenus. */
export const topMenu = (menu: HTMLElement): HTMLElement => {
  let top = menu;
  for (let up = parentMenu(top); up; up = parentMenu(top)) top = up;
  return top;
};

const isOpen = (menu: Element | null): boolean => menu?.matches(':popover-open') ?? false;

/** How one menu answers, beyond what every menu does. */
export interface MenuHooks {
  /** Marks a row with a submenu open or closed. Plain HTML sets aria-expanded; React renders it from state. */
  readonly expanded?: (row: HTMLElement, open: boolean) => void;
  /** Lets the menu itself take focus. Plain HTML adds tabindex="-1"; React renders it. */
  readonly focusable?: (menu: HTMLElement) => void;
  /** Closes the whole chain, after a choice or on Tab. */
  readonly close: () => void;
  /** A row was chosen; `checked` is the new state of a check or radio row. The chain is closed first unless kept. */
  readonly choose: (row: HTMLElement, checked: boolean | undefined) => void;
}

/**
 * Wires one menu (`[role=menu]` popover of rows): one plate under the pointer, the keys of `menuKey`, submenus that
 * open beside their row on hover (waiting while the pointer heads into an open one), on a click, or by key, and focus
 * that comes into the menu as it opens. Choosing a row closes the chain, unless a check or radio row sits in
 * `data-keep-open`, then calls `hooks.choose`. Every menu of a chain is wired on its own; each one marks the rows
 * that open its submenus and gives focus back to the row when a submenu that held it closes.
 */
export function wireMenu(root: HTMLElement, hooks: MenuHooks): Disposer {
  const plate = glide(root, { items: ROW });
  const controller = new AbortController();
  const { signal } = controller;
  const anchored = new Map<HTMLElement, Disposer>();
  // Where CSS anchor positioning is missing, an open submenu is kept beside its row as the page scrolls, until it
  // closes.
  const following = new Map<HTMLElement, Disposer>();
  const unfollow = (sub: HTMLElement): void => {
    following.get(sub)?.();
    following.delete(sub);
  };
  const mine = (target: EventTarget | null): HTMLElement | null => {
    const row = closest(target, ROW);
    return row && row.parentElement?.closest('.cz-menu') === root ? row : null;
  };
  const openRow = (): HTMLElement | undefined => rowsOf(root).find((row) => isOpen(submenuOf(row)));
  const closeSubmenus = (): void => {
    for (const row of rowsOf(root)) {
      const sub = submenuOf(row);
      if (!isOpen(sub)) continue;
      sub?.hidePopover();
      hooks.expanded?.(row, false);
    }
  };
  /** Opens a row's submenu beside it, and moves focus into it when `focus` says so. */
  const openSubmenu = (row: HTMLElement, focus: 'first' | 'none'): void => {
    const sub = submenuOf(row);
    if (!sub) return;
    if (!isOpen(sub)) {
      if (!anchored.has(sub)) anchored.set(sub, anchor(row, sub));
      // Opened by hover, the submenu leaves focus where it is; the keys or a click move it in.
      if (focus === 'none') sub.dataset.quiet = '';
      sub.showPopover();
      unfollow(sub);
      following.set(sub, follow(row, sub, placeBeside));
    }
    hooks.expanded?.(row, true);
    if (focus === 'first') rowsOf(sub)[0]?.focus({ preventScroll: true });
  };
  for (const row of rowsOf(root)) if (submenuOf(row)) hooks.expanded?.(row, isOpen(submenuOf(row)));

  // Opening brings focus in: onto the first row from the keyboard, onto the menu itself otherwise, unless whoever
  // opened it asked for quiet or put focus in it already. Closing puts the plate, the submenus and the search away.
  root.addEventListener(
    'toggle',
    (event) => {
      if (event.target !== root) return;
      if ((event as ToggleEvent).newState !== 'open') {
        plate.hide();
        closeSubmenus();
        search = NO_SEARCH;
        // Where a script placed this menu (beside its row, under a menu bar's item or a toolbar's More button, in
        // browsers without anchor positioning), its inline place goes with it.
        unplace(root);
        return;
      }
      if ('quiet' in root.dataset) {
        delete root.dataset.quiet;
        return;
      }
      // Focus already in the menu stays where it was put, as when a script opens it on the chosen row.
      if (root.contains(document.activeElement)) return;
      // The menu is placed on screen, so the page never scrolls to its row. Chrome 125 would scroll it far away when
      // focus lands before script has placed the menu.
      if (byKeyboard()) rowsOf(root)[0]?.focus({ preventScroll: true });
      else {
        if (!root.hasAttribute('tabindex')) hooks.focusable?.(root);
        root.focus({ preventScroll: true });
      }
    },
    { signal },
  );

  // A submenu closing by itself (Escape, a click outside) clears its row; focus that was inside goes back to the row.
  const hadFocus = new WeakSet<Element>();
  const rowFor = (sub: EventTarget | null): HTMLElement | undefined =>
    sub === root ? undefined : rowsOf(root).find((row) => submenuOf(row) === sub);
  root.addEventListener(
    'beforetoggle',
    (event) => {
      const sub = event.target as Element;
      if ((event as ToggleEvent).newState !== 'closed' || !rowFor(sub)) return;
      if (sub.contains(document.activeElement)) hadFocus.add(sub);
      else hadFocus.delete(sub);
    },
    { capture: true, signal },
  );
  root.addEventListener(
    'toggle',
    (event) => {
      const row = rowFor(event.target);
      if (!row || (event as ToggleEvent).newState !== 'closed') return;
      const sub = event.target as HTMLElement;
      unfollow(sub);
      hooks.expanded?.(row, false);
      if (hadFocus.has(sub) && isOpen(root)) row.focus({ preventScroll: true });
      hadFocus.delete(sub);
    },
    { capture: true, signal },
  );

  // Hover intent. A row with a submenu opens it after a beat. While one is open, another row takes over after a beat,
  // or after a longer one while the pointer heads into the open submenu: inside the triangle from where it was a
  // move ago to the submenu's near corners. Inside the submenu nothing changes.
  let timer = 0;
  let prev = { x: 0, y: 0 };
  let now = { x: 0, y: 0 };
  const later = (run: () => void, ms: number): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(run, ms);
  };
  const heading = (): boolean => {
    const sub = submenuOf(openRow() ?? null);
    if (!sub || !isOpen(sub)) return false;
    const box = sub.getBoundingClientRect();
    const edge = box.left >= root.getBoundingClientRect().right - 8 ? box.left : box.right;
    const corners = [prev, { x: edge, y: box.top - 8 }, { x: edge, y: box.bottom + 8 }] as const;
    const side = (p: { x: number; y: number }, q: { x: number; y: number }): number =>
      (now.x - q.x) * (p.y - q.y) - (p.x - q.x) * (now.y - q.y);
    const turns = [side(corners[0], corners[1]), side(corners[1], corners[2]), side(corners[2], corners[0])];
    return !(turns.some((turn) => turn < 0) && turns.some((turn) => turn > 0));
  };
  const hoverRow = (row: HTMLElement): void => {
    const current = openRow();
    if (current === row) {
      window.clearTimeout(timer);
      return;
    }
    const enter = (): void => {
      closeSubmenus();
      if (submenuOf(row)) openSubmenu(row, 'none');
    };
    if (current) later(enter, heading() ? 300 : 90);
    else if (submenuOf(row)) later(enter, 90);
  };
  root.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      prev = now;
      now = { x: event.clientX, y: event.clientY };
      if (closest(event.target, '.cz-menu') !== root) {
        window.clearTimeout(timer);
        return;
      }
      const row = mine(event.target);
      if (row && !unusable(row)) hoverRow(row);
    },
    { signal },
  );
  root.addEventListener('pointerleave', () => window.clearTimeout(timer), { signal });

  let search = NO_SEARCH;
  // Space held for the search is held on its way up too, where some browsers press the button.
  let heldSpace = false;
  root.addEventListener(
    'keydown',
    (event) => {
      if (closest(event.target, '.cz-menu') !== root || composing(event)) return;
      const list = rowsOf(root);
      const active = document.activeElement as HTMLElement;
      const index = list.indexOf(active);
      const out = menuKey(event, {
        index,
        labels: list.map(labelOf),
        submenu: index >= 0 && submenuOf(active) !== null,
        nested: parentMenu(root) !== null,
        rtl: rtl(root),
        search,
      });
      search = out.search;
      const { step } = out;
      if (!step) return;
      if (step.kind === 'leave') {
        hooks.close();
        return;
      }
      event.preventDefault();
      if (event.key === ' ') heldSpace = true;
      if (step.kind === 'move') list[step.index]?.focus();
      else if (step.kind === 'open') {
        closeSubmenus();
        openSubmenu(active, 'first');
      } else if (step.kind === 'back') root.hidePopover();
    },
    { signal },
  );
  root.addEventListener(
    'keyup',
    (event) => {
      if (event.key !== ' ' || !heldSpace) return;
      heldSpace = false;
      event.preventDefault();
    },
    { signal },
  );

  root.addEventListener(
    'click',
    (event) => {
      const row = mine(event.target);
      if (!row || unusable(row)) return;
      if (submenuOf(row)) {
        event.preventDefault();
        if (openRow() !== row) {
          closeSubmenus();
          openSubmenu(row, byKeyboard() ? 'first' : 'none');
        }
        return;
      }
      const checked = checkedAfter(row.getAttribute('role'), row.getAttribute('aria-checked'));
      const keep = checked !== undefined && row.closest('[data-keep-open]') !== null;
      if (!keep) hooks.close();
      hooks.choose(row, checked);
    },
    { signal },
  );
  return () => {
    controller.abort();
    window.clearTimeout(timer);
    closeSubmenus();
    for (const undo of anchored.values()) undo();
    anchored.clear();
    for (const stop of following.values()) stop();
    following.clear();
    unplace(root);
    plate.destroy();
  };
}

/**
 * Ticks a check row, or picks a radio row and clears the other radio rows beside it: those of its `[role=group]`, or,
 * for a row outside any group, the other rows outside groups in its menu.
 */
function check(row: HTMLElement, checked: boolean): void {
  if (row.getAttribute('role') === 'menuitemcheckbox') {
    row.setAttribute('aria-checked', String(checked));
    return;
  }
  const scope = row.closest('[role="group"], .cz-menu');
  for (const other of scope?.querySelectorAll('[role="menuitemradio"]') ?? []) {
    if (other.closest('[role="group"], .cz-menu') === scope) other.setAttribute('aria-checked', String(other === row));
  }
}

// One wiring per menu, however many parts ask for it: the page's enhance() and a menu bar both wire the bar's menus.
const wired = new WeakMap<HTMLElement, { users: number; readonly undo: Disposer }>();

/**
 * The plain HTML menu: `wireMenu` with its state in the markup. A check or radio row flips its `aria-checked`, a
 * choice fires `cz:select` with a `MenuSelectDetail` on the menu that holds the row, and what it sets is put back on
 * dispose. Asked for twice, it wires once and comes undone when the last one lets go.
 */
export function menuBehavior(root: HTMLElement): Disposer {
  let entry = wired.get(root);
  if (!entry) {
    const t = track();
    const undo = wireMenu(root, {
      expanded: (row, open) => t.attr(row, 'aria-expanded', String(open)),
      focusable: (menu) => t.attr(menu, 'tabindex', '-1'),
      close: () => topMenu(root).hidePopover(),
      choose: (row, checked) => {
        if (checked !== undefined) check(row, checked);
        const detail: MenuSelectDetail = checked === undefined ? selectDetail(row) : { ...selectDetail(row), checked };
        emit(root, 'cz:select', detail);
      },
    });
    entry = {
      users: 0,
      undo: () => {
        undo();
        t();
      },
    };
    wired.set(root, entry);
  }
  const mine = entry;
  mine.users += 1;
  let done = false;
  return () => {
    if (done) return;
    done = true;
    mine.users -= 1;
    if (mine.users > 0 || wired.get(root) !== mine) return;
    wired.delete(root);
    mine.undo();
  };
}
