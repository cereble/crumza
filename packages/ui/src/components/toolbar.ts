import { anchor, closest, combine, composing, emit, labelOf, placeBelow, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer, uniqueId } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { menu } from './menu.ts';
import { popover } from './popover.ts';

/** What `cz:change` carries when a toggle in a toolbar turns on or off. */
export interface ToolbarChangeDetail {
  readonly item: HTMLElement;
  readonly pressed: boolean;
  readonly value: string;
}

const FOCUSABLE = 'button, input, select, textarea, a[href], [tabindex]';
const MORE_ICON =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.5" cy="8" r="1.25" fill="currentColor"/><circle cx="8" cy="8" r="1.25" fill="currentColor"/><circle cx="12.5" cy="8" r="1.25" fill="currentColor"/></svg>';

const textEntry = (element: Element): boolean =>
  element.matches('input:not([type="button"], [type="checkbox"], [type="radio"]), textarea, select, [contenteditable]');

/** Pops a toggle's icon as it turns on. */
function pop(button: HTMLElement): void {
  const icon = button.querySelector('svg');
  if (!icon || calm(button)) return;
  const { duration, easing } = springEasing(SPRING.pop);
  icon.animate([{ scale: 0.7 }, { scale: 1 }], { duration, easing });
}

/**
 * A toolbar (`[role=toolbar]`): one Tab stop, with the arrows, Home and End moving between its controls (a text
 * field keeps its own arrows). One plate glides under the pointer. A button with `aria-pressed` toggles; in a
 * `.cz-toolbar-group[data-single]` exactly one stays pressed and the group's own plate slides to it. Either fires
 * `cz:change` with a `ToolbarChangeDetail` (`data-manual` leaves the state to the app). With `data-overflow`, what
 * no longer fits moves into a More menu at the end, as rows that do what the buttons do.
 */
export function toolbar(root: HTMLElement): Disposer {
  const undo: Disposer[] = [];
  const hover = glide(root, { items: '.cz-button' });
  undo.push(hover.destroy);
  const plates = new Map<HTMLElement, Glide>();
  for (const group of root.querySelectorAll<HTMLElement>('.cz-toolbar-group[data-single]')) {
    const plate = glide(group, {
      items: '.cz-button',
      selected: () => group.querySelector('.cz-button[aria-pressed="true"]'),
      hover: true,
    });
    plates.set(group, plate);
    undo.push(plate.destroy);
  }
  if (!root.hasAttribute('role')) root.setAttribute('role', 'toolbar');
  const controller = new AbortController();
  const { signal } = controller;

  // One Tab stop: the control last used, or the first.
  const controls = (): HTMLElement[] =>
    [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (control) =>
        !control.closest('.cz-popover, [data-overflowed]') &&
        !control.matches(':disabled, .cz-glide') &&
        control.getClientRects().length > 0,
    );
  const rove = (to: HTMLElement | undefined): void => {
    for (const control of controls()) control.tabIndex = control === to ? 0 : -1;
  };
  rove(controls()[0]);
  root.addEventListener(
    'focusin',
    (event) => {
      const control = event.target instanceof HTMLElement ? event.target : null;
      if (control && controls().includes(control)) rove(control);
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (!target || composing(event) || textEntry(target) || target.closest('.cz-popover')) return;
      const list = controls();
      const index = list.indexOf(target);
      if (index < 0) return;
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      const next =
        event.key === forward
          ? list[(index + 1) % list.length]
          : event.key === back
            ? list[(index - 1 + list.length) % list.length]
            : event.key === 'Home'
              ? list[0]
              : event.key === 'End'
                ? list.at(-1)
                : undefined;
      if (!next) return;
      event.preventDefault();
      next.focus();
    },
    { signal },
  );

  // Toggles.
  root.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '.cz-button[aria-pressed]');
      if (!button || !root.contains(button) || button.closest('.cz-popover') || button.hasAttribute('data-manual')) {
        return;
      }
      const group = button.closest<HTMLElement>('.cz-toolbar-group[data-single]');
      const pressed = group ? true : button.getAttribute('aria-pressed') !== 'true';
      if (group) {
        if (button.getAttribute('aria-pressed') === 'true') return;
        for (const other of group.querySelectorAll('.cz-button[aria-pressed]')) {
          other.setAttribute('aria-pressed', String(other === button));
        }
        plates.get(group)?.select();
      } else button.setAttribute('aria-pressed', String(pressed));
      if (pressed) pop(button);
      const detail: ToolbarChangeDetail = { item: button, pressed, value: button.dataset.value ?? labelFor(button) };
      emit(button, 'cz:change', detail);
    },
    { signal },
  );

  if (root.hasAttribute('data-overflow')) undo.push(overflow(root));
  return combine([() => controller.abort(), ...undo]);
}

/** A button's name for a menu row: its label, its tooltip without the key hint, or its text. */
function labelFor(button: HTMLElement): string {
  return (
    button.getAttribute('aria-label') ??
    button.dataset.tip?.replace(/\s+\S*[⌘⌥⇧⌃]\S*$/u, '') ??
    labelOf(button)
  ).trim();
}

/** Moves what does not fit into a More menu at the end of the toolbar, and back as the row grows. */
function overflow(root: HTMLElement): Disposer {
  const id = uniqueId('cz-toolbar-more');
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'cz-button cz-toolbar-more';
  more.dataset.variant = 'ghost';
  more.dataset.icon = '';
  more.setAttribute('aria-label', 'More');
  more.setAttribute('popovertarget', id);
  more.innerHTML = MORE_ICON;
  const list = document.createElement('div');
  list.id = id;
  list.className = 'cz-popover cz-menu';
  list.popover = 'auto';
  list.setAttribute('role', 'menu');
  root.append(more);
  document.body.append(list);
  const undoMenu = combine([menu(list), popover(list)]);
  const mirrors = new Map<HTMLElement, HTMLElement>();

  const items = (): HTMLElement[] =>
    [...root.children].filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && !child.matches('.cz-glide, .cz-toolbar-more, .cz-toolbar-spacer'),
    );
  const rowFor = (button: HTMLElement, group: HTMLElement | null): HTMLElement => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'cz-menu-item';
    const pressed = button.getAttribute('aria-pressed');
    row.setAttribute('role', pressed === null ? 'menuitem' : group ? 'menuitemradio' : 'menuitemcheckbox');
    if (pressed !== null) row.setAttribute('aria-checked', pressed);
    if (button.matches(':disabled')) row.disabled = true;
    const icon = pressed === null ? button.querySelector('svg')?.cloneNode(true) : null;
    if (icon) row.append(icon);
    row.append(labelFor(button));
    mirrors.set(row, button);
    return row;
  };
  const rebuild = (hidden: HTMLElement[]): void => {
    mirrors.clear();
    // The menu's own plate stays; only the rows are made again.
    list.replaceChildren(...list.querySelectorAll(':scope > .cz-glide'));
    for (const item of hidden) {
      if (item.matches('.cz-toolbar-sep')) {
        if (list.lastElementChild && !list.lastElementChild.matches('.cz-menu-sep')) {
          const sep = document.createElement('hr');
          sep.className = 'cz-menu-sep';
          list.append(sep);
        }
        continue;
      }
      const buttons = item.matches('.cz-button') ? [item] : [...item.querySelectorAll<HTMLElement>('.cz-button')];
      const single = item.matches('.cz-toolbar-group[data-single]') ? item : null;
      const holder = single ? document.createElement('div') : list;
      if (single) {
        holder.setAttribute('role', 'group');
        list.append(holder);
      }
      for (const button of buttons) holder.append(rowFor(button, single));
    }
    if (list.lastElementChild?.matches('.cz-menu-sep')) list.lastElementChild.remove();
    [...list.children].forEach((child, i) => {
      if (child instanceof HTMLElement) child.style.setProperty('--cz-index', String(i));
    });
  };
  const layout = (): void => {
    if (list.matches(':popover-open')) return;
    const all = items();
    for (const item of all) delete item.dataset.overflowed;
    more.hidden = true;
    // Measured by the items' own boxes: the wider targets a touch screen gives them reach past them and do not count,
    // and an item the page hides has no box to measure.
    let box = root.getBoundingClientRect();
    const endOf = (item: HTMLElement): number => {
      const rect = item.getBoundingClientRect();
      return rtl(root) ? box.right - rect.left : rect.right - box.left;
    };
    const placed = all.filter((item) => item.getClientRects().length > 0);
    if (placed.every((item) => endOf(item) <= box.width + 1)) {
      rebuild([]);
      return;
    }
    more.hidden = false;
    box = root.getBoundingClientRect();
    const room = box.width - more.offsetWidth - 4;
    const hidden: HTMLElement[] = [];
    for (const item of placed) {
      if (hidden.length > 0 || endOf(item) > room) hidden.push(item);
    }
    // A separator never ends the row.
    const shown = placed.filter((item) => !hidden.includes(item));
    if (shown.at(-1)?.matches('.cz-toolbar-sep')) hidden.unshift(shown.at(-1) as HTMLElement);
    for (const item of hidden) item.dataset.overflowed = '';
    // A pixel or two over with nothing actually cut off needs no More button.
    more.hidden = hidden.length === 0;
    rebuild(hidden);
  };
  // The row is measured again when it or any item changes size, and once the page's fonts have loaded.
  const observer = new ResizeObserver(layout);
  observer.observe(root);
  for (const item of items()) observer.observe(item);
  void document.fonts?.ready.then(layout);
  const controller = new AbortController();
  list.addEventListener(
    'cz:select',
    (event) => {
      const row = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
      mirrors.get(row)?.click();
    },
    { signal: controller.signal },
  );
  list.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') return;
      anchor(more, list);
      for (const [row, button] of mirrors) {
        const pressed = button.getAttribute('aria-pressed');
        if (pressed !== null) row.setAttribute('aria-checked', pressed);
      }
    },
    { signal: controller.signal },
  );
  list.addEventListener(
    'toggle',
    (event) => {
      if ((event as ToggleEvent).newState === 'open') placeBelow(more, list);
      else layout();
    },
    { signal: controller.signal },
  );
  return () => {
    controller.abort();
    observer.disconnect();
    undoMenu();
    for (const item of items()) delete item.dataset.overflowed;
    more.remove();
    list.remove();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-toolbar', attach: toolbar };
