import { closest, combine, emit, selectDetail } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/**
 * A menu (`[role=menu]` popover of `[role=menuitem]`): one plate under the pointer and the arrow keys, Home and End.
 * Opening moves focus into it: onto the first item from the keyboard, onto the menu itself otherwise, so arrow
 * keys work at once. Tab closes it; choosing an item closes it and fires `cz:select` with a `SelectDetail`.
 */
export function menu(root: HTMLElement): Disposer {
  const items = (): HTMLElement[] =>
    [...root.querySelectorAll<HTMLElement>('[role="menuitem"]')].filter((item) => !item.matches(':disabled'));
  const plate = glide(root, { items: '[role="menuitem"]' });
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'toggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') plate.hide();
      else if (byKeyboard()) items()[0]?.focus();
      else {
        if (!root.hasAttribute('tabindex')) root.tabIndex = -1;
        root.focus({ preventScroll: true });
      }
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const list = items();
      const index = list.indexOf(document.activeElement as HTMLElement);
      const next =
        event.key === 'ArrowDown'
          ? list[(index + 1) % list.length]
          : event.key === 'ArrowUp'
            ? list[index < 0 ? list.length - 1 : (index - 1 + list.length) % list.length]
            : event.key === 'Home'
              ? list[0]
              : event.key === 'End'
                ? list.at(-1)
                : undefined;
      if (next) {
        event.preventDefault();
        next.focus();
      } else if (event.key === 'Tab') root.hidePopover();
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, '[role="menuitem"]');
      if (!item) return;
      root.hidePopover();
      emit(root, 'cz:select', selectDetail(item));
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-menu', attach: menu };
