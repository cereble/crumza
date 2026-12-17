import {
  closest,
  combine,
  composing,
  emit,
  labelOf,
  noop,
  onBackdrop,
  onCommand,
  reveal,
  selectDetail,
} from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { animate } from '../lib/motion/animate.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import { type Disposer, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';

/**
 * A command palette (`dialog.cz-command`): ⌘K or Ctrl+K opens it from anywhere. Typing filters the items by their
 * text and `data-keywords`, the box resizes on a spring, and one plate follows the pointer and the arrow keys.
 * Choosing fires `cz:select` with a `SelectDetail`.
 */
export function commandPalette(root: HTMLDialogElement, options: { readonly shortcut?: string } = {}): Disposer {
  const { shortcut = 'k' } = options;
  const input = root.querySelector<HTMLInputElement>('.cz-command-search input');
  const list = root.querySelector<HTMLElement>('.cz-command-list');
  if (!input || !list) return noop;
  const items = [...list.querySelectorAll<HTMLElement>('.cz-command-item')];
  const groups = [...list.querySelectorAll<HTMLElement>('.cz-command-group')];
  const empty = list.querySelector<HTMLElement>('.cz-command-empty');
  list.id ||= uniqueId('cz-command-list');
  list.setAttribute('role', 'listbox');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-expanded', 'true');
  for (const item of items) {
    item.id ||= uniqueId('cz-command-item');
    item.setAttribute('role', 'option');
  }
  const text = new Map(items.map((item) => [item, `${labelOf(item)} ${item.dataset.keywords ?? ''}`.toLowerCase()]));
  const plate = glide(list, { items: '.cz-command-item:not([hidden])' });

  let active: HTMLElement | null = null;
  const visible = (): HTMLElement[] => items.filter((item) => !item.hidden);
  const activate = (item: HTMLElement | null, scroll = true): void => {
    active?.removeAttribute('aria-selected');
    active = item;
    item?.setAttribute('aria-selected', 'true');
    if (!item) {
      input.removeAttribute('aria-activedescendant');
      plate.hide();
      return;
    }
    input.setAttribute('aria-activedescendant', item.id);
    plate.moveTo(item);
    if (scroll) reveal(item);
  };
  const filter = (): void => {
    const before = root.offsetHeight;
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    for (const item of items) item.hidden = !words.every((word) => text.get(item)?.includes(word));
    for (const group of groups) group.hidden = !group.querySelector('.cz-command-item:not([hidden])');
    const shown = visible();
    if (empty) empty.hidden = shown.length > 0;
    activate(shown[0] ?? null, false);
    list.scrollTop = 0;
    const after = root.offsetHeight;
    if (Math.abs(after - before) > 1 && root.open) {
      void animate(root, { height: [`${before}px`, `${after}px`] }, springEasing(SPRING.snappy));
    }
  };
  let from: Element | null = null;
  const open = (source: Element | null): void => {
    if (root.open) return;
    from = source;
    input.value = '';
    filter();
    void openFrom(root, source);
    input.focus();
  };
  const close = (value?: string): void => void closeTo(root, from, value);
  const choose = (item: HTMLElement): void => {
    const detail = selectDetail(item);
    emit(root, 'cz:select', detail);
    close(detail.value);
  };

  const controller = new AbortController();
  const { signal } = controller;
  onCommand(
    root,
    (command, source) => {
      if (command !== 'show-modal') return false;
      open(source);
      return true;
    },
    signal,
  );
  document.addEventListener(
    'keydown',
    (event) => {
      if (!(event.metaKey || event.ctrlKey) || event.defaultPrevented) return;
      // The key's place as well as its letter, so the shortcut works on every keyboard layout. A palette that took the
      // press first marks it, so two palettes never open together.
      if (event.code !== `Key${shortcut.toUpperCase()}` && event.key.toLowerCase() !== shortcut) return;
      event.preventDefault();
      if (root.open) close();
      else open(null);
    },
    { signal },
  );
  input.addEventListener('input', filter, { signal });
  input.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      const shown = visible();
      const index = active ? shown.indexOf(active) : -1;
      const next =
        event.key === 'ArrowDown'
          ? shown[(index + 1) % shown.length]
          : event.key === 'ArrowUp'
            ? shown[index < 0 ? shown.length - 1 : (index - 1 + shown.length) % shown.length]
            : undefined;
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
      if (event.pointerType === 'touch') return;
      const item = closest(event.target, '.cz-command-item');
      if (item && item !== active) activate(item, false);
    },
    { signal },
  );
  list.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, '.cz-command-item');
      if (item) choose(item);
    },
    { signal },
  );
  root.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      close('cancel');
    },
    { signal },
  );
  onBackdrop(root, () => close('cancel'), signal);
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: 'dialog.cz-command',
  attach: (element) => commandPalette(element as HTMLDialogElement),
};
