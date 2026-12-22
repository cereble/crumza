import { announce } from '../lib/announce.ts';
import { closest, combine, emit, labelOf, noop, onModalRequest, reveal, selectDetail, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing, isShortcut } from '../lib/keys.ts';
import { animate } from '../lib/motion/animate.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import { type Disposer, pointerMoved, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { rove } from '../lib/roving.ts';
import { holdsWords, searchWords } from './command-core.ts';

const ITEM = '.cz-command-item';

/**
 * A command palette (`dialog.cz-command`): ⌘K or Ctrl+K opens it from anywhere (another letter with `data-shortcut`
 * or the `shortcut` option). Typing filters the items by their text and `data-keywords`, the box resizes on a spring,
 * and one plate follows the pointer and the arrow keys. Items added to the list later are searched and reached too, and
 * the words of `.cz-command-empty` are read out when nothing matches.
 * Asked open again while it shrinks away, by the shortcut or its button, it takes the close back and stays. Choosing
 * fires `cz:select` with a `SelectDetail`.
 */
export function commandPalette(root: HTMLDialogElement, options: { readonly shortcut?: string } = {}): Disposer {
  const shortcut = (options.shortcut ?? root.dataset.shortcut ?? 'k').toLowerCase();
  const input = root.querySelector<HTMLInputElement>('.cz-command-search input');
  const list = root.querySelector<HTMLElement>('.cz-command-list');
  if (!input || !list) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  // Every attribute the palette sets on its markup goes back on dispose.
  const t = track(signal);
  if (!list.id) t.attr(list, 'id', uniqueId('cz-command-list'));
  t.attr(list, 'role', 'listbox');
  t.attr(input, 'role', 'combobox');
  t.attr(input, 'aria-controls', list.id);
  t.attr(input, 'aria-expanded', 'true');
  const setup = (item: HTMLElement): void => {
    if (!item.id) t.attr(item, 'id', uniqueId('cz-command-item'));
    if (item.getAttribute('role') !== 'option') t.attr(item, 'role', 'option');
  };
  // The items are read from the list each time, so ones added later are searched and reached as well.
  const items = (): HTMLElement[] => {
    const all = [...list.querySelectorAll<HTMLElement>(ITEM)];
    for (const item of all) setup(item);
    return all;
  };
  items();
  const textOf = (item: HTMLElement): string => `${labelOf(item)} ${item.dataset.keywords ?? ''}`;
  const emptyOf = (): HTMLElement | null => list.querySelector<HTMLElement>('.cz-command-empty');
  const plate = glide(list, { items: `${ITEM}:not([hidden])` });

  let active: HTMLElement | null = null;
  const visible = (): HTMLElement[] => items().filter((item) => !item.hidden);
  const activate = (item: HTMLElement | null, scroll = true): void => {
    if (active) t.attr(active, 'aria-selected', null);
    active = item;
    if (!item) {
      t.attr(input, 'aria-activedescendant', null);
      plate.hide();
      return;
    }
    t.attr(item, 'aria-selected', 'true');
    t.attr(input, 'aria-activedescendant', item.id);
    plate.moveTo(item);
    if (scroll) reveal(item);
  };
  const hide = (element: HTMLElement, hidden: boolean): void => {
    if (element.hidden !== hidden) t.attr(element, 'hidden', hidden ? '' : null);
  };
  // The words for no match are said in the page's status region, once each time the list runs out of matches: inside
  // the listbox a screen reader hears only options.
  let said = false;
  const tell = (): void => {
    if (active) said = false;
    else if (root.open && !said) {
      said = true;
      announce(emptyOf()?.textContent?.trim() ?? '');
    }
  };
  const filter = (fresh = true): void => {
    const before = root.offsetHeight;
    const words = searchWords(input.value);
    for (const item of items()) hide(item, !holdsWords(textOf(item), words));
    for (const group of list.querySelectorAll<HTMLElement>('.cz-command-group')) {
      hide(group, !group.querySelector(`${ITEM}:not([hidden])`));
    }
    const shown = visible();
    const empty = emptyOf();
    if (empty) {
      if (!empty.hasAttribute('aria-hidden')) t.attr(empty, 'aria-hidden', 'true');
      hide(empty, shown.length > 0);
    }
    // A new search starts at the top; items arriving keep the reader where they are.
    const keep = !fresh && active?.isConnected && !active.hidden ? active : null;
    activate(keep ?? shown[0] ?? null, false);
    tell();
    if (fresh) list.scrollTop = 0;
    const after = root.offsetHeight;
    if (Math.abs(after - before) > 1 && root.open) {
      void animate(root, { height: [`${before}px`, `${after}px`] }, springEasing(SPRING.snappy));
    }
  };
  // Items added or taken away while the palette shows are filtered at once; the active one stays if it can.
  const isItem = (node: Node): boolean =>
    node instanceof Element && (node.matches(`${ITEM}, .cz-command-group`) || node.querySelector(ITEM) !== null);
  const watcher = new MutationObserver((records) => {
    if (!root.open) return;
    if (records.some((record) => [...record.addedNodes, ...record.removedNodes].some(isItem))) filter(false);
  });
  watcher.observe(list, { childList: true, subtree: true });

  let from: Element | null = null;
  // True from a close until the palette has gone, or is asked open again: then it takes the close back and stays, as
  // it was, with its search.
  let leaving = false;
  const open = (source: Element | null): void => {
    if (root.open && !leaving) return;
    if (!root.open) {
      from = source;
      input.value = '';
      said = false;
      filter();
    }
    leaving = false;
    void openFrom(root, from).catch(() => {});
    opened(root);
    input.focus();
    tell();
  };
  const close = (value?: string): void => {
    if (!root.open) return;
    leaving = true;
    void closeTo(root, from, value);
  };
  const choose = (item: HTMLElement): void => {
    const detail = selectDetail(item);
    emit(root, 'cz:select', detail);
    close(detail.value);
  };

  onModalRequest(root, { open, close, dismissable: () => true }, signal);
  document.addEventListener(
    'keydown',
    (event) => {
      // A palette that took the press first marks it, so two palettes never open together.
      if (event.defaultPrevented || !isShortcut(event, shortcut)) return;
      event.preventDefault();
      if (root.open && !leaving) close();
      else open(null);
    },
    { signal },
  );
  input.addEventListener('input', () => filter(), { signal });
  input.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      // Home and End stay with the text being typed.
      const arrow = event.key === 'ArrowDown' || event.key === 'ArrowUp';
      const next = arrow ? rove(event, visible(), active, { orientation: 'vertical' }) : undefined;
      if (next) {
        event.preventDefault();
        activate(next);
      } else if (event.key === 'Enter' && active) {
        event.preventDefault();
        choose(active);
      }
    },
    { signal },
  );
  // A mouse or a pen takes the item it moves over; a finger moving over the list is scrolling it.
  list.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch' || !pointerMoved(event)) return;
      const item = closest(event.target, ITEM);
      if (item && item !== active) activate(item, false);
    },
    { signal },
  );
  list.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, ITEM);
      if (item) choose(item);
    },
    { signal },
  );
  root.addEventListener(
    'close',
    () => {
      if (!root.open) leaving = false;
    },
    { signal },
  );
  return combine([() => controller.abort(), () => watcher.disconnect(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: 'dialog.cz-command',
  attach: (element) => commandPalette(element as HTMLDialogElement),
};
