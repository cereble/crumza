import { announce } from '../lib/announce.ts';
import { closest, combine, composing, emit, noop, reveal, type SelectDetail, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, type Disposer, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { first, last, matchAt, shownFor, step } from './option-list.ts';
import { ink, liveOptions, markActive, OPTION, presenter } from './select-popup.ts';

/** What `cz:change` carries from a combobox: the chosen option's value, or an empty string for none. */
export interface ComboboxChangeDetail {
  readonly value: string;
}

// The value each combobox held at first, kept past its disposer, so one that leaves the page and comes back still
// resets to it, not to what was chosen since.
const firsts = new WeakMap<HTMLElement, string>();

/**
 * A combobox: `.cz-combobox` around an `input[role=combobox]`, whose `aria-controls` names a `popover` listbox of
 * `[role=option]` items with their words in a `.cz-option-label`; the options are read live, so options added after a
 * fetch count at once. Typing filters the options and inks the matched part; the arrow keys and the pointer move one
 * plate, and the option the keys are on carries `data-active`. Enter or a click chooses: the field takes the option's
 * words, a hidden input in the `.cz-combobox` takes its value for a form, and `cz:select` fires with the option as
 * `item`, its value and its words. Leaving the field with words that name no option puts back the chosen option's
 * words; emptying it, or Escape on a closed list, clears the value. Every change of value fires `cz:change`. An option
 * with `aria-disabled="true"` cannot be chosen. A `.cz-option-empty` in the list shows when nothing matches, and its
 * words are said in the page's status region.
 */
export function combobox(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('input[role="combobox"]');
  const list = input ? document.getElementById(input.getAttribute('aria-controls') ?? '') : null;
  if (!input || !list) return noop;
  const t = track();
  const toggle = root.querySelector<HTMLButtonElement>('.cz-combobox-toggle');
  const field = root.querySelector<HTMLInputElement>(':scope > input[type="hidden"]');
  const textOf = (option: HTMLElement): HTMLElement => option.querySelector<HTMLElement>('.cz-option-label') ?? option;
  const read = liveOptions(list, textOf);
  // The words for no match show where they are written, but are no part of what a screen reader reads as the list,
  // which holds options only: they are said in the page's one status region instead.
  const empty = list.querySelector<HTMLElement>('.cz-option-empty');
  if (empty) t.attr(empty, 'aria-hidden', 'true');
  const plate = glide(list, { items: `${OPTION}:not([hidden])` });
  const present = presenter(
    list,
    () => input,
    () => close(),
  );

  const byValue = (named: string): HTMLElement | null =>
    read.all().find((option) => read.value(option) === named) ?? null;
  const prepare = (option: HTMLElement): void => {
    if (!option.id) t.attr(option, 'id', uniqueId('cz-option'));
  };
  const isOpen = (): boolean => list.matches(':popover-open');

  let active: HTMLElement | null = null;
  const activate = (option: HTMLElement | null, scroll = true, keys = byKeyboard()): void => {
    active = option;
    if (option) prepare(option);
    t.attr(input, 'aria-activedescendant', option ? option.id : null);
    markActive(list, option && keys ? option : null, t);
    if (!option) {
      plate.hide();
      return;
    }
    plate.moveTo(option);
    if (scroll) reveal(option, list);
  };
  const open = (): void => {
    if (isOpen() || input.disabled) return;
    present.show();
    t.attr(root, 'data-open', '');
    t.attr(input, 'aria-expanded', 'true');
  };
  const close = (): void => {
    if (!isOpen()) return;
    void present.hide();
    t.attr(root, 'data-open', null);
    t.attr(input, 'aria-expanded', 'false');
    activate(null);
  };

  // Shows the options whose words hold the typed text and inks it; an open list puts the first one that can be
  // chosen in hand. Nothing matching is said once until something matches again.
  let said = false;
  const filter = (): void => {
    const query = input.value;
    const all = read.all();
    const model = read.model();
    const shown = shownFor(model, query);
    const length = query.trim().length;
    all.forEach((option, i) => {
      prepare(option);
      const visible = shown[i] ?? true;
      if (option.hidden === visible) t.attr(option, 'hidden', visible ? null : '');
      const words = read.label(option);
      ink(textOf(option), words, visible ? matchAt(words, query) : -1, length);
    });
    const any = shown.some(Boolean);
    if (empty && empty.hidden !== any) t.attr(empty, 'hidden', any ? '' : null);
    if (any) said = false;
    else if (isOpen() && !said) {
      said = true;
      const words = empty?.textContent?.trim() ?? '';
      announce(words);
    }
    activate(isOpen() ? (all[first(model, shown)] ?? null) : null, false);
  };
  // At either end, the keys go round to the other.
  const move = (by: 1 | -1): void => {
    const all = read.all();
    const model = read.model();
    const shown = shownFor(model, input.value);
    const at = active ? all.indexOf(active) : -1;
    let next = step(model, at, by, shown);
    if (next === at && at >= 0) next = by > 0 ? first(model, shown) : last(model, shown);
    activate(all[next] ?? null);
  };

  // The value: the chosen option is marked, and the hidden input holds its value. Both stay when the behaviour is
  // undone, as a native field keeps its value.
  let value = '';
  const hold = (option: HTMLElement | null, named = option ? read.value(option) : ''): void => {
    for (const other of read.all()) {
      const chosen = String(other === option);
      if (other.getAttribute('aria-selected') !== chosen) other.setAttribute('aria-selected', chosen);
    }
    if (field && field.value !== named) field.value = named;
    if (named === value) return;
    value = named;
    emit<ComboboxChangeDetail>(root, 'cz:change', { value: named });
  };
  const choose = (option: HTMLElement): void => {
    if (read.disabled(option)) return;
    const words = read.label(option);
    input.value = words;
    close();
    filter();
    hold(option);
    emit<SelectDetail>(root, 'cz:select', { item: option, value: read.value(option), label: words });
  };
  // Words that name no option never stay in a field that is left: words that are an option's become that option, and
  // anything else gives way to the chosen option's words. An emptied field has no value, unless it is empty only
  // because the chosen option has not come yet; typing it empty clears the value as it happens.
  const commit = (): void => {
    const typed = input.value.trim().toLowerCase();
    if (typed === '') {
      input.value = '';
      if (!value || byValue(value)) hold(null);
    } else {
      const named = read.all().find((option) => !read.disabled(option) && read.label(option).toLowerCase() === typed);
      const chosen = named ?? byValue(value);
      if (named) hold(named);
      if (chosen) input.value = read.label(chosen);
      else if (!value) input.value = '';
    }
    filter();
  };
  // An input event the combobox fires itself, for words it cleared, does not open the list.
  let own = false;
  const clear = (): void => {
    input.value = '';
    hold(null);
    filter();
    own = true;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    own = false;
  };

  // What is chosen now: the option marked chosen, else the one the hidden input names. The first time, that is also
  // what a reset goes back to.
  const marked = read.all().find((option) => option.getAttribute('aria-selected') === 'true') ?? null;
  value = marked ? read.value(marked) : (field?.value ?? '');
  if (field && field.value !== value) field.value = value;
  if (marked && input.value === '') input.value = read.label(marked);
  if (!firsts.has(root)) firsts.set(root, value);

  // Options that arrive later take up the value the hidden input names, and the field shows their words.
  const arrived = new MutationObserver(() => {
    const option = value ? byValue(value) : null;
    if (!option || option.getAttribute('aria-selected') === 'true') return;
    hold(option);
    if (input.value === '') input.value = read.label(option);
  });
  arrived.observe(list, { childList: true, subtree: true });

  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener(
    'input',
    () => {
      if (own) return;
      if (input.value === '') hold(null);
      open();
      filter();
    },
    { signal },
  );
  input.addEventListener(
    'keydown',
    (event) => {
      if (event.defaultPrevented || composing(event)) return;
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp': {
          event.preventDefault();
          const by = event.key === 'ArrowDown' ? 1 : -1;
          if (isOpen()) {
            move(by);
            break;
          }
          // A closed list opens with the first match in hand, or with Arrow Up the last.
          open();
          filter();
          if (by < 0) {
            const model = read.model();
            activate(read.all()[last(model, shownFor(model, input.value))] ?? null);
          }
          break;
        }
        case 'Enter':
          if (isOpen() && active) {
            event.preventDefault();
            choose(active);
          } else {
            // The words are settled before the form, if any, is sent.
            close();
            commit();
          }
          break;
        case 'Escape':
          // Escape closes the list, then clears the words; either way it is the combobox's, so a dialog around it
          // stays open. With nothing to close or clear, it is left to the page.
          if (isOpen()) {
            event.preventDefault();
            close();
          } else if (input.value) {
            event.preventDefault();
            clear();
          }
          break;
        case 'Tab':
          close();
          break;
      }
    },
    { signal },
  );
  input.addEventListener(
    'blur',
    () => {
      close();
      // Focus that leaves with the window comes back to the field, with its words still there.
      if (document.activeElement !== input) commit();
    },
    { signal },
  );
  // A press on the list keeps focus in the field, so the list stays open for the click that chooses.
  list.addEventListener('pointerdown', (event) => event.preventDefault(), { signal });
  // A mouse or a pen takes the option it moves over; a finger moving over the list is scrolling it.
  list.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      const option = closest(event.target, OPTION);
      if (option && option !== active && list.contains(option) && !read.disabled(option))
        activate(option, false, false);
    },
    { signal },
  );
  list.addEventListener(
    'click',
    (event) => {
      const option = closest(event.target, OPTION);
      if (option && list.contains(option)) choose(option);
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
  // A form reset puts the field's own words back but not the hidden value: the value chosen at first comes back, and
  // the field shows its option's words.
  let resetting = 0;
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(() => {
        close();
        const kept = firsts.get(root) ?? '';
        const option = kept ? byValue(kept) : null;
        hold(option, kept);
        if (option) input.value = read.label(option);
        filter();
      });
    },
    { signal },
  );
  return combine([
    t,
    () => controller.abort(),
    () => window.clearTimeout(resetting),
    () => arrived.disconnect(),
    present.destroy,
    plate.destroy,
    // Undone while open, it closes at once and takes the ink off.
    () => {
      if (list.matches(':popover-open')) list.hidePopover();
      for (const option of read.all()) ink(textOf(option), read.label(option), -1, 0);
    },
  ]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-combobox', attach: combobox };
