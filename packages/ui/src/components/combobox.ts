import { announce } from '../lib/announce.ts';
import { closest, combine, emit, noop, reveal, type SelectDetail, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { byKeyboard, type Disposer, pointerMoved, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import {
  type Choice,
  first,
  last,
  matchAt,
  NO_CHOICE,
  type SelectOption,
  settledOn,
  shownFor,
  step,
} from './option-list.ts';
import { centre, ink, liveOptions, markActive, OPTION, presenter, watchOptions } from './select-popup.ts';

/** What `cz:change` carries from a combobox: the chosen option's value, or an empty string for none. */
export interface ComboboxChangeDetail {
  readonly value: string;
}

// What each combobox held at first, kept past its disposer, so one that leaves the page and comes back still resets to
// it, not to what was chosen since.
const firsts = new WeakMap<HTMLElement, Choice>();

/**
 * A combobox: `.cz-combobox` around an `input[role=combobox]`, whose `aria-controls` names a `popover` listbox of
 * `[role=option]` items with their words in a `.cz-option-label`; the options are read live, so options added after a
 * fetch count at once. It opens on every option with the chosen one in hand; typing filters them and inks the matched
 * part, or with `data-filter="none"` leaves that to the page, which brings the ones that match itself, as from a
 * server. The arrow keys and the pointer move one plate, and the option the keys are on carries `data-active`. Enter
 * or a click chooses: the field takes the option's words, a hidden input in the `.cz-combobox` takes its value for a
 * form, and `cz:select` fires with the option as `item`, its value and its words. Leaving the field with words that
 * name no option puts back the chosen option's words; emptying it, or Escape on a closed list, clears the value. Every
 * change of value fires `cz:change`; dispatch `cz:value-set` with a value as detail to set it from outside. An option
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
    if (isOpen() || input.disabled || input.readOnly) return;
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

  // What it holds, with the words of the chosen option, kept for when that option is out of the list, as when the page
  // brings other options for each search.
  let now = NO_CHOICE;
  // What the options are matched with.
  let query = '';
  const matches = (model: readonly SelectOption[]): boolean[] =>
    shownFor(model, root.dataset.filter === 'none' ? '' : query);

  // Shows the options that match and inks the match. Nothing matching is said once until something matches again.
  let said = false;
  const filter = (): void => {
    const model = read.model();
    const shown = matches(model);
    const length = query.trim().length;
    read.all().forEach((option, i) => {
      prepare(option);
      const visible = shown[i] ?? true;
      if (option.hidden === visible) t.attr(option, 'hidden', visible ? null : '');
      const words = model[i]?.label ?? '';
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
  };
  const match = (end: 'first' | 'last' = 'first'): HTMLElement | null => {
    const model = read.model();
    return read.all()[(end === 'first' ? first : last)(model, matches(model))] ?? null;
  };
  // The option an open list starts on: the chosen one, or while a search is typed its first match, or its last.
  const start = (end: 'first' | 'last' = 'first'): HTMLElement | null => {
    const chosen = query === '' && now.label ? byValue(now.value) : null;
    return chosen && !read.disabled(chosen) ? chosen : match(end);
  };
  // The chosen option's own words are no search, so a field that shows them opens on every option.
  const openOn = (end: 'first' | 'last' = 'first'): void => {
    open();
    if (!isOpen()) return;
    query = input.value === now.label ? '' : input.value;
    filter();
    const option = start(end);
    if (option) centre(option, list);
    activate(option, false);
  };
  // At either end, the keys go round to the other.
  const move = (by: 1 | -1): void => {
    const model = read.model();
    const all = read.all();
    const at = active ? all.indexOf(active) : -1;
    const next = step(model, at, by, matches(model));
    activate(next === at ? match(by > 0 ? 'first' : 'last') : (all[next] ?? null));
  };

  // The chosen option is marked, and the hidden input holds its value. Both stay when the behaviour is undone, as a
  // native field keeps its value. The page hears of a change, unless it made it.
  const hold = (next: Choice, tell = true): void => {
    const option = next.value || next.label ? byValue(next.value) : null;
    for (const other of read.all()) {
      const chosen = String(other === option);
      if (other.getAttribute('aria-selected') !== chosen) other.setAttribute('aria-selected', chosen);
    }
    if (field && field.value !== next.value) field.value = next.value;
    const changed = next.value !== now.value;
    now = next;
    if (changed && tell) emit<ComboboxChangeDetail>(root, 'cz:change', { value: next.value });
  };
  const choiceOf = (option: HTMLElement): Choice => ({ value: read.value(option), label: read.label(option) });
  const choose = (option: HTMLElement): void => {
    if (read.disabled(option)) return;
    const choice = choiceOf(option);
    input.value = choice.label;
    close();
    hold(choice);
    emit<SelectDetail>(root, 'cz:select', { item: option, ...choice });
  };
  const commit = (): void => {
    const next = settledOn(read.model(), input.value, now);
    input.value = next.label;
    hold(next);
  };
  // An input event the combobox fires itself, for words it cleared, does not open the list.
  let own = false;
  const clear = (): void => {
    input.value = '';
    hold(NO_CHOICE);
    own = true;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    own = false;
  };
  // Takes up an option for the value in force. A field that shows the words it had, or none, shows the option's.
  const adopt = (option: HTMLElement): void => {
    const { label } = now;
    hold(choiceOf(option));
    if (input.value === label) input.value = now.label;
  };

  // What is chosen now: the option marked chosen, else the one the hidden input names. The first time, that is also
  // what a reset goes back to.
  const marked = read.all().find((option) => option.getAttribute('aria-selected') === 'true');
  now = { value: marked ? read.value(marked) : (field?.value ?? ''), label: '' };
  if (field && field.value !== now.value) field.value = now.value;
  const named = marked ?? (now.value ? byValue(now.value) : null);
  if (named) adopt(named);
  if (!firsts.has(root)) firsts.set(root, now);

  // Options that come or go: one that has the value in force is the chosen one, and an open list is searched again.
  const unwatch = watchOptions(list, () => {
    const option = now.value ? byValue(now.value) : null;
    if (option) adopt(option);
    else hold(now);
    if (!isOpen()) return;
    filter();
    if (!active || active.hidden || !list.contains(active)) activate(start());
  });

  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener(
    'input',
    () => {
      if (own) return;
      if (input.value === '') hold(NO_CHOICE);
      open();
      if (!isOpen()) return;
      query = input.value;
      filter();
      activate(match());
    },
    { signal },
  );
  input.addEventListener(
    'keydown',
    (event) => {
      if (event.defaultPrevented || composing(event) || input.readOnly) return;
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp': {
          event.preventDefault();
          const down = event.key === 'ArrowDown';
          if (isOpen()) move(down ? 1 : -1);
          else openOn(down ? 'first' : 'last');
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
      if (event.pointerType === 'touch' || !pointerMoved(event)) return;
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
      openOn();
    },
    { signal },
  );
  // A value the page sets shows its option's words; one whose option has not come shows none until it does.
  root.addEventListener(
    'cz:value-set',
    (event) => {
      if (event.target !== root) return;
      const value = String((event as CustomEvent<unknown>).detail ?? '');
      const option = value ? byValue(value) : null;
      close();
      hold(option ? choiceOf(option) : { value, label: '' }, false);
      input.value = now.label;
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
        const kept = firsts.get(root) ?? NO_CHOICE;
        const option = kept.value ? byValue(kept.value) : null;
        hold(option ? choiceOf(option) : kept);
        if (now.label) input.value = now.label;
      });
    },
    { signal },
  );
  return combine([
    t,
    () => controller.abort(),
    () => window.clearTimeout(resetting),
    unwatch,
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
