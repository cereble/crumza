import { anchor, closest, combine, emit, label, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { type Disposer, uniqueId } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { menuBehavior } from './menu-core.ts';
import { popover } from './popover.ts';
import {
  controlsOf,
  itemsOf,
  nameOf,
  overflowStart,
  pop,
  type ToolbarChangeDetail,
  textEntry,
  toolbarKey,
} from './toolbar-core.ts';

export type { ToolbarChangeDetail } from './toolbar-core.ts';

const MORE_ICON =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.5" cy="8" r="1.25" fill="currentColor"/><circle cx="8" cy="8" r="1.25" fill="currentColor"/><circle cx="12.5" cy="8" r="1.25" fill="currentColor"/></svg>';

/**
 * A toolbar (`[role=toolbar]`): one Tab stop, with the arrows, Home and End moving between its controls (a text
 * field keeps its own arrows). One plate glides under the pointer. A button with `aria-pressed` toggles; in a
 * `.cz-toolbar-group[data-single]` exactly one stays pressed and the group's own plate slides to it. Either fires
 * `cz:change` with a `ToolbarChangeDetail` (`data-manual` leaves the state to the app). With `data-overflow`, what
 * no longer fits moves into a More menu at the end, as rows that do what the buttons do; `data-label-more` on the
 * toolbar names its button. Controls the page adds, hides, turns off or takes away later keep to all of this.
 */
export function toolbar(root: HTMLElement): Disposer {
  const hover = glide(root, { items: '.cz-button' });
  const plates = new Map<HTMLElement, Glide>();
  // Each one-choice group has a plate of its own.
  const dress = (): void => {
    for (const [group, plate] of plates) {
      if (root.contains(group)) continue;
      plate.destroy();
      plates.delete(group);
    }
    for (const group of root.querySelectorAll<HTMLElement>('.cz-toolbar-group[data-single]')) {
      if (plates.has(group)) continue;
      const plate = glide(group, {
        items: '.cz-button',
        selected: () => group.querySelector('.cz-button[aria-pressed="true"]'),
        hover: true,
      });
      plates.set(group, plate);
    }
  };
  dress();
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  if (!root.hasAttribute('role')) t.attr(root, 'role', 'toolbar');

  // One Tab stop: the control last used, or the first. A control that still says 0 but is no stop any more, such as
  // one the More menu holds now, says -1, so it is never a second stop when it comes back.
  const rove = (to: HTMLElement | undefined): void => {
    for (const control of controlsOf(root)) t.attr(control, 'tabindex', control === to ? '0' : '-1');
    for (const stale of root.querySelectorAll<HTMLElement>('[tabindex="0"]')) {
      if (stale !== to && !stale.closest('.cz-popover')) t.attr(stale, 'tabindex', '-1');
    }
  };
  // After the row changes: the stop stays while it shows and can be used, else the first control takes over.
  const restop = (): void => {
    const list = controlsOf(root);
    rove(list.find((control) => control.getAttribute('tabindex') === '0') ?? list[0]);
  };
  rove(controlsOf(root)[0]);
  root.addEventListener(
    'focusin',
    (event) => {
      const control = event.target instanceof HTMLElement ? event.target : null;
      if (control && controlsOf(root).includes(control)) rove(control);
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (!target || composing(event) || target.closest('.cz-popover')) return;
      const list = controlsOf(root);
      const to = toolbarKey(event, {
        index: list.indexOf(target),
        count: list.length,
        rtl: rtl(root),
        typing: textEntry(target),
      });
      const next = to === null ? undefined : list[to];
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
      const detail: ToolbarChangeDetail = { item: button, pressed, value: button.dataset.value ?? nameOf(button) };
      emit(button, 'cz:change', detail);
    },
    { signal },
  );

  const more = root.hasAttribute('data-overflow') ? overflow(root, restop) : null;
  // The More button and the plates come and go with the toolbar's own work, which is no change of the page's.
  const pages = (node: Node): boolean => node instanceof Element && !node.matches('.cz-glide, .cz-toolbar-more');
  const changed = new MutationObserver((records) => {
    const count = records.some((record) =>
      record.type === 'attributes' ? pages(record.target) : [...record.addedNodes, ...record.removedNodes].some(pages),
    );
    if (!count) return;
    dress();
    if (more) more.refresh();
    else restop();
  });
  changed.observe(root, { childList: true, subtree: true, attributeFilter: ['disabled', 'hidden'] });
  return combine([
    () => controller.abort(),
    () => changed.disconnect(),
    hover.destroy,
    () => {
      for (const plate of plates.values()) plate.destroy();
    },
    () => more?.destroy(),
  ]);
}

interface Overflow {
  /** Measures the row again, items added since included. */
  refresh(): void;
  readonly destroy: Disposer;
}

/**
 * Moves what does not fit into a More menu at the end of the toolbar, and back as the row grows; `laidOut` runs after
 * each pass, so the toolbar can keep its one Tab stop on a control that shows.
 */
function overflow(root: HTMLElement, laidOut: () => void): Overflow {
  const controller = new AbortController();
  const { signal } = controller;
  const id = uniqueId('cz-toolbar-more');
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'cz-button cz-toolbar-more';
  // Made after the toolbar chose its stop, so it starts as no stop of its own.
  more.tabIndex = -1;
  more.dataset.variant = 'ghost';
  more.dataset.icon = '';
  const name = label(root, 'more');
  more.setAttribute('aria-label', name);
  more.setAttribute('aria-haspopup', 'menu');
  more.setAttribute('popovertarget', id);
  more.innerHTML = MORE_ICON;
  const list = document.createElement('div');
  list.id = id;
  list.className = 'cz-popover cz-menu';
  list.popover = 'auto';
  list.setAttribute('role', 'menu');
  root.append(more);
  // Beside the toolbar, not at the end of the page: inside a modal dialog it is inside the dialog too, where it can be
  // reached and pressed.
  root.after(list);
  const untie = anchor(more, list);
  const undoMenu = combine([menuBehavior(list), popover(list)]);
  const mirrors = new Map<HTMLElement, HTMLElement>();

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
    row.append(nameOf(button));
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
    if (signal.aborted) return;
    measure();
    laidOut();
  };
  const measure = (): void => {
    if (list.matches(':popover-open')) return;
    const all = itemsOf(root);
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
    const cut = overflowStart(
      placed.map(endOf),
      box.width - more.offsetWidth - 4,
      placed.map((item) => item.matches('.cz-toolbar-sep')),
    );
    const hidden = placed.slice(cut);
    for (const item of hidden) item.dataset.overflowed = '';
    // A pixel or two over with nothing actually cut off needs no More button.
    more.hidden = hidden.length === 0;
    rebuild(hidden);
  };
  // The row is measured again when it or any item changes size, and once the page's fonts have loaded.
  const observer = new ResizeObserver(layout);
  observer.observe(root);
  const watched = new Set<HTMLElement>();
  const watch = (): void => {
    const now = new Set(itemsOf(root));
    for (const item of watched) {
      if (now.has(item)) continue;
      watched.delete(item);
      observer.unobserve(item);
    }
    for (const item of now) {
      if (watched.has(item)) continue;
      watched.add(item);
      observer.observe(item);
    }
  };
  watch();
  void document.fonts?.ready.then(layout);
  list.addEventListener(
    'cz:select',
    (event) => {
      const row = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
      mirrors.get(row)?.click();
    },
    { signal },
  );
  list.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') return;
      for (const [row, button] of mirrors) {
        const pressed = button.getAttribute('aria-pressed');
        if (pressed !== null) row.setAttribute('aria-checked', pressed);
      }
    },
    { signal },
  );
  // The popover behaviour keeps the open menu under the button; once it closes, the row is measured again.
  list.addEventListener(
    'toggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') layout();
    },
    { signal },
  );
  return {
    refresh: () => {
      watch();
      layout();
    },
    destroy: () => {
      controller.abort();
      observer.disconnect();
      undoMenu();
      untie();
      for (const item of itemsOf(root)) delete item.dataset.overflowed;
      more.remove();
      list.remove();
    },
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-toolbar', attach: toolbar };
