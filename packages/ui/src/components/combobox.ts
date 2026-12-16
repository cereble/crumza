import { anchor, closest, combine, composing, emit, labelOf, noop, placeBelow, reveal } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { type Disposer, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/**
 * A combobox: `input[role=combobox]` with `aria-controls` naming a `popover` listbox of `[role=option]` items.
 * Typing filters the options and inks the matched part; arrow keys and the pointer move one plate; Enter or a click
 * chooses and fires `cz:select` with the option as `item`, its value and its label.
 */
export function combobox(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('input[role="combobox"]');
  const list = input ? document.getElementById(input.getAttribute('aria-controls') ?? '') : null;
  if (!input || !list) return noop;
  const toggle = root.querySelector<HTMLButtonElement>('.cz-combobox-toggle');
  const options = [...list.querySelectorAll<HTMLElement>('[role="option"]')];
  const empty = list.querySelector<HTMLElement>('.cz-option-empty');
  const textOf = (option: HTMLElement): HTMLElement => option.querySelector('.cz-option-label') ?? option;
  const labels = new Map(options.map((option) => [option, labelOf(textOf(option))]));
  for (const option of options) option.id ||= uniqueId('cz-option');
  anchor(input, list);
  const plate = glide(list, { items: '[role="option"]:not([hidden])' });

  let active: HTMLElement | null = null;
  const visible = (): HTMLElement[] => options.filter((option) => !option.hidden);
  const activate = (option: HTMLElement | null, scroll = true): void => {
    active = option;
    if (!option) {
      input.removeAttribute('aria-activedescendant');
      plate.hide();
      return;
    }
    input.setAttribute('aria-activedescendant', option.id);
    plate.moveTo(option);
    if (scroll) reveal(option);
  };
  const isOpen = (): boolean => list.matches(':popover-open');
  const open = (): void => {
    if (isOpen()) return;
    list.style.setProperty('min-width', `${input.offsetWidth}px`);
    list.showPopover();
    placeBelow(input, list);
    root.dataset.open = '';
    input.setAttribute('aria-expanded', 'true');
  };
  const close = (): void => {
    if (!isOpen()) return;
    list.hidePopover();
    delete root.dataset.open;
    input.setAttribute('aria-expanded', 'false');
    activate(null);
  };
  const filter = (): void => {
    const query = input.value.trim().toLowerCase();
    for (const option of options) {
      const label = labels.get(option) ?? '';
      const at = query ? label.toLowerCase().indexOf(query) : -1;
      option.hidden = query !== '' && at < 0;
      const text = textOf(option);
      if (at < 0) {
        text.textContent = label;
        continue;
      }
      const mark = document.createElement('mark');
      mark.textContent = label.slice(at, at + query.length);
      text.replaceChildren(label.slice(0, at), mark, label.slice(at + query.length));
    }
    const shown = visible();
    if (empty) empty.hidden = shown.length > 0;
    // Only an open list has an option in hand; a closed one points at nothing.
    activate(isOpen() ? (shown[0] ?? null) : null, false);
  };
  const choose = (option: HTMLElement): void => {
    for (const other of options) other.setAttribute('aria-selected', String(other === option));
    input.value = labels.get(option) ?? '';
    close();
    filter();
    const label = labels.get(option) ?? '';
    emit(root, 'cz:select', { item: option, value: option.dataset.value ?? label, label });
  };
  const move = (by: 1 | -1): void => {
    const shown = visible();
    if (shown.length === 0) return;
    const index = active ? shown.indexOf(active) : -1;
    const next = index < 0 ? (by > 0 ? 0 : shown.length - 1) : (index + by + shown.length) % shown.length;
    activate(shown[next] ?? null);
  };

  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener(
    'input',
    () => {
      open();
      filter();
    },
    { signal },
  );
  input.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp':
          event.preventDefault();
          if (!isOpen()) {
            open();
            filter();
          } else move(event.key === 'ArrowDown' ? 1 : -1);
          break;
        case 'Enter':
          if (isOpen() && active) {
            event.preventDefault();
            choose(active);
          }
          break;
        case 'Escape':
          if (isOpen()) {
            event.preventDefault();
            close();
          } else if (input.value) {
            input.value = '';
            filter();
          }
          break;
        case 'Tab':
          close();
          break;
      }
    },
    { signal },
  );
  input.addEventListener('blur', close, { signal });
  list.addEventListener('pointerdown', (event) => event.preventDefault(), { signal });
  // A mouse or a pen takes the option it moves over; a finger moving over the list is scrolling it.
  list.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      const option = closest(event.target, '[role="option"]');
      if (option && option !== active) activate(option, false);
    },
    { signal },
  );
  list.addEventListener(
    'click',
    (event) => {
      const option = closest(event.target, '[role="option"]');
      if (option) choose(option);
    },
    { signal },
  );
  toggle?.addEventListener('pointerdown', (event) => event.preventDefault(), { signal });
  toggle?.addEventListener(
    'click',
    () => {
      if (isOpen()) {
        close();
        return;
      }
      input.focus();
      open();
      filter();
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-combobox', attach: combobox };
