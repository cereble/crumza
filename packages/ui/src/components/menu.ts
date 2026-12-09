import { anchor, closest, combine, composing, emit, labelOf, placeBeside, rtl, selectDetail } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/** Every kind of row a menu holds. */
export const ROW = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** What `cz:select` carries from a menu: the row, its value and label, and for a check or radio row its new state. */
export interface MenuSelectDetail {
  readonly item: HTMLElement;
  readonly value: string;
  readonly label: string;
  readonly checked?: boolean;
}

/** The rows of this menu itself, not of a submenu inside it, that can be used. */
export const rowsOf = (menu: HTMLElement): HTMLElement[] =>
  [...menu.querySelectorAll<HTMLElement>(ROW)].filter(
    (row) => row.parentElement?.closest('.cz-menu') === menu && !row.matches(':disabled, [aria-disabled="true"]'),
  );

/** The submenu a row opens: the menu after it in its `.cz-menu-sub`. */
export const submenuOf = (row: Element): HTMLElement | null =>
  row.parentElement?.matches('.cz-menu-sub') ? row.parentElement.querySelector<HTMLElement>(':scope > .cz-menu') : null;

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

/** Opens a row's submenu beside it, and moves focus into it when `focus` says so. */
export function openSubmenu(row: HTMLElement, focus: 'first' | 'menu' | 'none' = 'none'): void {
  const sub = submenuOf(row);
  if (!sub) return;
  if (!isOpen(sub)) {
    anchor(row, sub);
    // Opened by hover, the submenu leaves focus where it is; the keys or a click move it in.
    if (focus === 'none') sub.dataset.quiet = '';
    sub.showPopover();
    placeBeside(row, sub);
  }
  row.setAttribute('aria-expanded', 'true');
  if (focus === 'first') rowsOf(sub)[0]?.focus();
  else if (focus === 'menu') sub.focus({ preventScroll: true });
}

/** Ticks a check row, or picks a radio row and clears the others of its group. Returns the new state. */
function check(row: HTMLElement): boolean {
  if (row.getAttribute('role') === 'menuitemcheckbox') {
    const on = row.getAttribute('aria-checked') !== 'true';
    row.setAttribute('aria-checked', String(on));
    return on;
  }
  const group = row.closest('[role="group"]') ?? row.closest('.cz-menu');
  for (const other of group?.querySelectorAll('[role="menuitemradio"]') ?? []) {
    if (other.closest('.cz-menu') === row.closest('.cz-menu'))
      other.setAttribute('aria-checked', String(other === row));
  }
  return true;
}

/**
 * A menu (`[role=menu]` popover of rows): one plate under the pointer and the arrow keys, Home, End and typing a
 * row's first letters. Rows may be plain (`menuitem`), checks (`menuitemcheckbox`) or radios (`menuitemradio`, one
 * per `[role=group]`). A row in a `.cz-menu-sub` opens the menu after it, beside the row: on hover, with the
 * arrow toward it, Enter or Space; the arrow back or Escape closes it. Hover waits while the pointer heads for an
 * open submenu, so crossing other rows on the way does not close it. Choosing a row closes the whole chain (a check
 * or radio row keeps it open with `data-keep-open`) and fires `cz:select` with a `MenuSelectDetail`.
 */
export function menu(root: HTMLElement): Disposer {
  const plate = glide(root, { items: ROW });
  const controller = new AbortController();
  const { signal } = controller;
  const mine = (target: EventTarget | null): HTMLElement | null => {
    const row = closest(target, ROW);
    return row && row.parentElement?.closest('.cz-menu') === root ? row : null;
  };
  const openRow = (): HTMLElement | undefined =>
    rowsOf(root).find((row) => row.getAttribute('aria-expanded') === 'true');
  const closeSubmenus = (): void => {
    for (const row of rowsOf(root)) {
      if (row.getAttribute('aria-expanded') !== 'true') continue;
      row.setAttribute('aria-expanded', 'false');
      const sub = submenuOf(row);
      if (isOpen(sub)) sub?.hidePopover();
    }
  };
  for (const row of rowsOf(root)) if (submenuOf(row)) row.setAttribute('aria-expanded', 'false');

  // A submenu closing by itself (Escape, a click outside) clears its row; focus that was inside goes back to the row.
  let hadFocus = false;
  root.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState === 'closed') hadFocus = root.contains(document.activeElement);
    },
    { signal },
  );
  root.addEventListener(
    'toggle',
    (event) => {
      if (event.target !== root) return;
      if ((event as ToggleEvent).newState !== 'open') {
        plate.hide();
        closeSubmenus();
        typed = '';
        const parent = parentMenu(root);
        const row = parent ? rowsOf(parent).find((candidate) => submenuOf(candidate) === root) : null;
        row?.setAttribute('aria-expanded', 'false');
        if (hadFocus && row && isOpen(parent)) row.focus({ preventScroll: true });
        hadFocus = false;
        return;
      }
      if ('quiet' in root.dataset) delete root.dataset.quiet;
      else if (byKeyboard()) rowsOf(root)[0]?.focus();
      else {
        if (!root.hasAttribute('tabindex')) root.tabIndex = -1;
        root.focus({ preventScroll: true });
      }
    },
    { signal },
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
    const row = openRow();
    const sub = row ? submenuOf(row) : null;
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
      if (submenuOf(row)) openSubmenu(row);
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
      if (row && !row.matches(':disabled, [aria-disabled="true"]')) hoverRow(row);
    },
    { signal },
  );
  root.addEventListener('pointerleave', () => window.clearTimeout(timer), { signal });

  let typed = '';
  let typedAt = 0;
  root.addEventListener(
    'keydown',
    (event) => {
      if (closest(event.target, '.cz-menu') !== root || composing(event)) return;
      const list = rowsOf(root);
      const active = document.activeElement as HTMLElement;
      const index = list.indexOf(active);
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      let next: HTMLElement | undefined;
      if (event.key === 'ArrowDown') next = list[(index + 1) % list.length];
      else if (event.key === 'ArrowUp')
        next = list[index < 0 ? list.length - 1 : (index - 1 + list.length) % list.length];
      else if (event.key === 'Home') next = list[0];
      else if (event.key === 'End') next = list.at(-1);
      else if ((event.key === forward || event.key === 'Enter' || event.key === ' ') && submenuOf(active)) {
        event.preventDefault();
        closeSubmenus();
        openSubmenu(active, 'first');
        return;
      } else if (event.key === back && parentMenu(root)) {
        event.preventDefault();
        root.hidePopover();
        return;
      } else if (event.key === 'Tab') {
        topMenu(root).hidePopover();
        return;
      } else if (event.key.length === 1 && event.key !== ' ' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        // Typing a row's first letters moves to it; a pause starts the word again.
        typed = event.timeStamp - typedAt > 600 ? event.key : typed + event.key;
        typedAt = event.timeStamp;
        const word = typed.toLowerCase();
        const from = index < 0 ? 0 : typed.length === 1 ? index + 1 : index;
        const order = [...list.slice(from), ...list.slice(0, from)];
        next = order.find((row) => labelOf(row).toLowerCase().startsWith(word));
      }
      if (next) {
        event.preventDefault();
        next.focus();
      }
    },
    { signal },
  );

  root.addEventListener(
    'click',
    (event) => {
      const row = mine(event.target);
      if (!row || row.matches(':disabled, [aria-disabled="true"]')) return;
      if (submenuOf(row)) {
        event.preventDefault();
        if (openRow() !== row) {
          closeSubmenus();
          openSubmenu(row, byKeyboard() ? 'first' : 'none');
        }
        return;
      }
      const kind = row.getAttribute('role');
      const checked = kind === 'menuitem' ? undefined : check(row);
      const keep = checked !== undefined && row.closest('[data-keep-open]') !== null;
      if (!keep) topMenu(root).hidePopover();
      const detail: MenuSelectDetail = checked === undefined ? selectDetail(row) : { ...selectDetail(row), checked };
      emit(root, 'cz:select', detail);
    },
    { signal },
  );
  return combine([() => controller.abort(), () => window.clearTimeout(timer), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-menu', attach: menu };
