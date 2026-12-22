import { closest, combine, emit, label, noop, reveal, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing, typesText } from '../lib/keys.ts';
import { byKeyboard, type Disposer, pointerMoved, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import {
  first,
  last,
  matchAt,
  type SelectOption,
  shownFor,
  step,
  TYPING_PAUSE,
  typeahead,
  typedSoFar,
} from './option-list.ts';
import {
  centre,
  focusFromLabels,
  ink,
  labelIds,
  liveOptions,
  markActive,
  OPTION,
  presenter,
  swapLabel,
  wantsSheet,
  watchOptions,
} from './select-popup.ts';

/** What `cz:change` carries from a select: the chosen option's value, or an empty string for none. */
export interface SelectChangeDetail {
  readonly value: string;
}

/** Where opening puts the option in hand: on the chosen one, or on the first or the last. */
export type ListboxStart = 'chosen' | 'first' | 'last';

export interface ListboxSetup {
  /** The button with `role="combobox"` that opens the list. */
  readonly trigger: HTMLButtonElement;
  /** What the popup hangs under: the trigger, or a multi select's field. */
  readonly anchor: HTMLElement;
  /** Picks an option, by a click, Enter or Space; `keyboard` is true for a key. */
  readonly pick: (option: HTMLElement, keyboard: boolean) => void;
  /** Called when the list gains or loses options, as after a fetch, to mark the chosen ones among them. */
  readonly changed: () => void;
}

/** The popup a select and a multi select share, wired by `listbox()`. */
export interface Listbox {
  readonly popup: HTMLElement;
  readonly list: HTMLElement;
  /** The options in order, shown or not, as the list has them now. */
  options(): HTMLElement[];
  /** Which options a search shows, in the same order. */
  shown(): boolean[];
  /** An option's words and value. */
  label(option: HTMLElement): string;
  value(option: HTMLElement): string;
  /** The options as data, for the option model. */
  model(): SelectOption[];
  isOpen(): boolean;
  open(start?: ListboxStart): void;
  /** Closes the list; with `focus`, focus goes back to the trigger. */
  close(focus?: boolean): void;
  /** Puts an option in hand: the plate goes to it and the keys carry on from it. */
  activate(option: HTMLElement | null, scroll?: boolean): void;
  readonly destroy: Disposer;
}

/** How far the keys move the option in hand. */
const STEPS: Readonly<Record<string, number>> = { ArrowDown: 1, ArrowUp: -1, PageDown: 10, PageUp: -10 };

/**
 * The list a select and a multi select open: a `.cz-select-popup` popover inside `root` holding a `.cz-select-list`
 * listbox of `[role=option]` rows, in `.cz-select-group`s if you like, read live, so options added later count. It
 * opens from the trigger on Enter, Space, the arrow keys, a typed letter or a click, as a list under the anchor or as a
 * sheet on a narrow touch screen. The keys, typing and the pointer move one plate, and the option the keys are on
 * carries `data-active`; a search field (`data-search` on `root`, named by `data-label-search`) filters the rows and
 * inks what matches, and `data-label-empty` says when nothing does. `setup.pick` decides what choosing does. Shared by
 * the select and the multi select; its destroy gives back everything it changed.
 */
export function listbox(root: HTMLElement, setup: ListboxSetup): Listbox | null {
  const { trigger, anchor, pick, changed } = setup;
  const popup = root.querySelector<HTMLElement>(':scope > .cz-select-popup');
  const list = popup?.querySelector<HTMLElement>('.cz-select-list');
  if (!popup || !list) return null;
  const t = track();
  const multiple = list.getAttribute('aria-multiselectable') === 'true';
  if (!list.id) t.attr(list, 'id', uniqueId('cz-select-list'));
  // The keys live on the trigger or the search, so the list, which a browser could make a stop for scrolling, is none.
  if (!list.hasAttribute('tabindex')) t.attr(list, 'tabindex', '-1');
  if (!popup.hasAttribute('popover')) t.attr(popup, 'popover', 'manual');
  t.attr(trigger, 'aria-haspopup', 'listbox');
  t.attr(trigger, 'aria-expanded', 'false');
  t.attr(trigger, 'aria-controls', list.id);

  // The search field, made from data-search and named in the page's words.
  let search = popup.querySelector<HTMLInputElement>('.cz-select-search > input');
  if (!search && 'search' in root.dataset) {
    const name = label(root, 'search');
    const field = document.createElement('div');
    field.className = 'cz-select-search';
    search = document.createElement('input');
    search.type = 'text';
    search.setAttribute('aria-label', name);
    search.placeholder = name;
    search.autocomplete = 'off';
    search.spellcheck = false;
    field.append(search);
    popup.prepend(t.made(field));
  }
  // The words for no match fill a status line, so a screen reader hears them; it is empty while something matches.
  // They come from data-label-empty, or from a .cz-select-empty the page wrote them in.
  const given = popup.querySelector<HTMLElement>('.cz-select-empty');
  const givenWords = given?.textContent ?? '';
  let empty = given;
  let nothing = '';
  if (search) {
    nothing = root.hasAttribute('data-label-empty') || !givenWords.trim() ? label(root, 'empty') : givenWords.trim();
    if (!empty) {
      empty = document.createElement('div');
      empty.className = 'cz-select-empty';
      list.after(t.made(empty));
    }
  }
  if (empty) {
    t.attr(empty, 'role', 'status');
    t.attr(empty, 'hidden', null);
    empty.textContent = '';
  }
  if (search) {
    t.attr(search, 'role', 'combobox');
    t.attr(search, 'aria-autocomplete', 'list');
    t.attr(search, 'aria-expanded', 'true');
    t.attr(search, 'aria-controls', list.id);
  }

  const read = liveOptions(list);
  const options = read.all;
  // An option the list gains later gets its id and its place out of the tab order as it is first used.
  const prepare = (option: HTMLElement): void => {
    if (!option.id) t.attr(option, 'id', uniqueId('cz-option'));
    if (!option.hasAttribute('tabindex')) t.attr(option, 'tabindex', '-1');
  };
  let query = '';
  let shown: boolean[] = [];

  // Shows the options that match the search, inks the letters that match, hides groups left empty, and numbers the
  // shown rows for their entrance.
  const filter = (): void => {
    const all = options();
    shown = shownFor(read.model(), query);
    const length = query.trim().length;
    all.forEach((option, i) => {
      prepare(option);
      const visible = shown[i] ?? true;
      if (option.hidden === visible) t.attr(option, 'hidden', visible ? null : '');
      const words = read.label(option);
      ink(option, words, visible ? matchAt(words, query) : -1, length);
    });
    for (const group of list.querySelectorAll<HTMLElement>('.cz-select-group')) {
      const hide = ![...group.querySelectorAll<HTMLElement>(OPTION)].some((option) => !option.hidden);
      if (group.hidden !== hide) t.attr(group, 'hidden', hide ? '' : null);
    }
    let index = 0;
    for (const row of list.querySelectorAll<HTMLElement>(`${OPTION}, .cz-select-heading`)) {
      if (!row.closest('[hidden]')) t.style(row, '--cz-index', String(index++));
    }
    if (empty) empty.textContent = shown.some(Boolean) ? '' : nothing;
  };

  const plate = glide(list, { items: OPTION, hover: false });
  let active: HTMLElement | null = null;
  const isOpen = (): boolean => trigger.getAttribute('aria-expanded') === 'true';
  // While the list is open, the one of the trigger and the search field that has focus points at the option in hand.
  const point = (): void => {
    const holder = search && document.activeElement === search ? search : trigger;
    for (const element of [trigger, search]) {
      if (element)
        t.attr(element, 'aria-activedescendant', element === holder && active && isOpen() ? active.id : null);
    }
  };
  const activate = (option: HTMLElement | null, scroll = true, keys = byKeyboard()): void => {
    if (option) prepare(option);
    active = option;
    point();
    markActive(list, option && keys && isOpen() ? option : null, t);
    if (!option) return;
    plate.moveTo(option);
    if (scroll) reveal(option, list);
  };
  const go = (index: number): void => {
    const option = options()[index];
    if (option) activate(option);
  };
  const at = (): number => (active ? options().indexOf(active) : -1);

  // The option an open list starts on. A chosen one that a search hides or that cannot be chosen gives way to the first.
  const startOn = (start: ListboxStart): HTMLElement | null => {
    const all = options();
    const data = read.model();
    const chosen = all.findIndex(
      (option, i) => option.getAttribute('aria-selected') === 'true' && !option.hidden && !data[i]?.disabled,
    );
    const end = start === 'last' ? last(data, shown) : first(data, shown);
    return all[start === 'chosen' && chosen >= 0 ? chosen : end] ?? null;
  };

  // Closed or on its way out, nothing in the popup takes focus.
  t.attr(popup, 'inert', '');
  const present = presenter(
    popup,
    () => anchor,
    () => close(true),
  );
  function open(start: ListboxStart = 'chosen'): void {
    if (isOpen() || trigger.disabled || !popup || !list) return;
    query = '';
    if (search) search.value = '';
    filter();
    t.attr(popup, 'data-sheet', wantsSheet() ? '' : null);
    t.attr(trigger, 'aria-expanded', 'true');
    t.attr(popup, 'inert', null);
    present.show();
    const option = startOn(start);
    if (option) {
      centre(option, list);
      plate.moveTo(option, { instant: true });
    }
    activate(option, false);
    // A sheet leaves the search to a tap, so a phone's keyboard does not come up over the list.
    if (search && !popup.hasAttribute('data-sheet')) search.focus({ preventScroll: true });
    else trigger.focus({ preventScroll: true });
  }
  function close(focus = false): void {
    if (!isOpen() || !popup) return;
    t.attr(trigger, 'aria-expanded', 'false');
    activate(null);
    typed = '';
    // Focus left in a popup going inert would drop to the page, so it goes back to the trigger.
    if (focus || popup.contains(document.activeElement)) trigger.focus({ preventScroll: true });
    t.attr(popup, 'inert', '');
    void present.hide();
  }

  // Typing a few letters moves to the option they start; a pause starts the word again.
  let typed = '';
  let typedAt = 0;
  const typeTo = (event: KeyboardEvent): void => {
    typed = typedSoFar(typed, event.key, event.timeStamp - typedAt);
    typedAt = event.timeStamp;
    const index = typeahead(read.model(), typed, at(), shown);
    if (index >= 0) go(index);
  };
  const keys = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || composing(event)) return;
    const inSearch = event.currentTarget === search;
    if (!isOpen()) {
      if (inSearch) return;
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        open();
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        open(event.key === 'Home' ? 'first' : 'last');
      } else if (typesText(event)) {
        event.preventDefault();
        open();
        // With a search, the letter starts it; without, it moves to an option.
        if (search && document.activeElement === search) {
          search.value = event.key;
          search.dispatchEvent(new Event('input', { bubbles: true }));
        } else typeTo(event);
      }
      return;
    }
    const data = read.model();
    const by = STEPS[event.key];
    if (event.key === 'ArrowUp' && event.altKey) {
      event.preventDefault();
      if (active && !multiple) pick(active, true);
      else close(true);
    } else if (by !== undefined) {
      event.preventDefault();
      go(step(data, at(), by, shown));
    } else if ((event.key === 'Home' || event.key === 'End') && !inSearch) {
      event.preventDefault();
      go(event.key === 'Home' ? first(data, shown) : last(data, shown));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (active) pick(active, true);
    } else if (event.key === ' ' && !inSearch) {
      event.preventDefault();
      // A space inside a word being typed is part of it, as in New York.
      if (typed && event.timeStamp - typedAt <= TYPING_PAUSE) typeTo(event);
      else if (active) pick(active, true);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (!inSearch && typesText(event)) {
      event.preventDefault();
      typeTo(event);
    }
  };

  const controller = new AbortController();
  const { signal } = controller;
  trigger.addEventListener('keydown', keys, { signal });
  search?.addEventListener('keydown', keys, { signal });
  search?.addEventListener(
    'input',
    () => {
      query = search?.value ?? '';
      filter();
      list.scrollTop = 0;
      activate(options()[first(read.model(), shown)] ?? null, false);
    },
    { signal },
  );
  trigger.addEventListener(
    'click',
    () => {
      if (isOpen()) close(true);
      else open();
    },
    { signal },
  );
  // While open, a press on the trigger or the popup leaves focus where it is, so the click that follows counts.
  trigger.addEventListener(
    'mousedown',
    (event) => {
      if (isOpen()) event.preventDefault();
    },
    { signal },
  );
  popup.addEventListener(
    'mousedown',
    (event) => {
      if (!closest(event.target, 'input')) event.preventDefault();
    },
    { signal },
  );
  // Escape closes it from anything in the popup, such as a multi select's actions, which Tab reaches.
  popup.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !isOpen()) return;
      event.preventDefault();
      close(true);
    },
    { signal },
  );
  // The pointer puts an option in hand; a finger only chooses, so the plate moves with the choice.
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
      if (option && list.contains(option) && !read.disabled(option)) pick(option, false);
    },
    { signal },
  );
  // Focus moving between the trigger and the search takes the option in hand with it.
  root.addEventListener(
    'focusin',
    () => {
      if (isOpen()) point();
    },
    { signal },
  );
  // A press anywhere else, focus leaving the select (Tab past its last part), or the window losing focus closes it.
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (isOpen() && !(event.target instanceof Node && root.contains(event.target))) close();
    },
    { capture: true, signal },
  );
  root.addEventListener(
    'focusout',
    (event) => {
      const next = event.relatedTarget;
      if (isOpen() && next instanceof Node && !root.contains(next)) close();
    },
    { signal },
  );
  window.addEventListener('blur', () => close(), { signal });
  filter();
  // Options that come or go while the list is open are searched as the others are, and one that went is not in hand.
  const unwatch = watchOptions(list, () => {
    changed();
    filter();
    if (isOpen() && (!active || active.hidden || !list.contains(active))) activate(startOn('chosen'));
  });

  return {
    popup,
    list,
    options,
    shown: () => shown,
    label: read.label,
    value: read.value,
    model: read.model,
    isOpen,
    open,
    close,
    activate,
    destroy: combine([
      t,
      () => {
        if (given) given.textContent = givenWords;
      },
      () => controller.abort(),
      unwatch,
      focusFromLabels(trigger),
      present.destroy,
      plate.destroy,
      // Undone while open, it closes at once and takes the ink off.
      () => {
        if (popup.matches(':popover-open')) popup.hidePopover();
        for (const option of options()) ink(option, read.label(option), -1, 0);
      },
    ]),
  };
}

/**
 * Names a trigger by its labels and then its words (aria-labelledby), and its list by the labels, unless the page
 * named them. A page's own aria-labelledby gets the words added; an aria-label stands in for a label. The select's and
 * the multi select's own, not an API for apps; through `t`, so undoing the behaviour takes the names off again.
 */
export function nameTrigger(trigger: HTMLButtonElement, words: HTMLElement, list: HTMLElement, t: Tracker): void {
  if (!words.id) t.attr(words, 'id', uniqueId('cz-select-value'));
  const own = trigger
    .getAttribute('aria-labelledby')
    ?.split(/\s+/)
    .filter((id) => id && id !== words.id);
  let ids = own ?? labelIds(trigger, t);
  if (ids.length === 0 && trigger.hasAttribute('aria-label')) {
    if (!trigger.id) t.attr(trigger, 'id', uniqueId('cz-select'));
    if (!list.hasAttribute('aria-label')) t.attr(list, 'aria-label', trigger.getAttribute('aria-label') ?? '');
    ids = [trigger.id];
  } else if (ids.length > 0 && !list.hasAttribute('aria-labelledby') && !list.hasAttribute('aria-label')) {
    t.attr(list, 'aria-labelledby', ids.join(' '));
  }
  t.attr(trigger, 'aria-labelledby', [...ids, words.id].join(' '));
}

/**
 * The validation stand-in of a required select or multi select: an unseen field the form checks, holding the value,
 * that hands focus to the trigger when the browser points at it. Made, through `t`, when the trigger has
 * `aria-required="true"`. The select's and the multi select's own, not an API for apps.
 */
export function requiredProxy(root: HTMLElement, trigger: HTMLButtonElement, t: Tracker): HTMLInputElement | null {
  if (trigger.getAttribute('aria-required') !== 'true') return null;
  let proxy = root.querySelector<HTMLInputElement>(':scope > .cz-select-proxy');
  if (!proxy) {
    proxy = document.createElement('input');
    proxy.className = 'cz-select-proxy';
    proxy.tabIndex = -1;
    proxy.setAttribute('aria-hidden', 'true');
    proxy.required = true;
    root.append(t.made(proxy));
  }
  // It belongs to the trigger's form, also one named with form="".
  const form = trigger.getAttribute('form');
  if (form) t.attr(proxy, 'form', form);
  return proxy;
}

// The value each select chose at first, kept past its disposer, so a select that leaves the page and comes back
// still resets to it, not to what was chosen since. Null stands for the first option, which may not be there yet.
const firsts = new WeakMap<HTMLElement, string | null>();

/**
 * A select: `.cz-select` around a `.cz-select-trigger` button with `role="combobox"`, which shows the chosen option in
 * its `.cz-select-value`, and a `.cz-select-popup` popover with the `.cz-select-list` listbox. The list grows out of
 * the trigger (or comes up as a sheet on a narrow touch screen) on Enter, Space, the arrow keys, a typed letter or a
 * click; Enter, Space or a click chooses and closes it, and Escape, a press outside or focus leaving the select closes
 * it. The chosen option carries `aria-selected="true"`; a hidden input in the select takes its value for a form, and a
 * form reset puts back the option chosen at first. A value the hidden input names before its option is in the list
 * waits for the option, as when options come after a fetch. With `data-placeholder`, nothing is chosen until someone
 * chooses; without it, the first option is. Every choice fires `cz:change` with the value; dispatch `cz:value-set`
 * with a value as detail to set it from outside.
 */
export function select(root: HTMLElement): Disposer {
  const trigger = root.querySelector<HTMLButtonElement>(':scope > .cz-select-trigger');
  if (!trigger) return noop;
  const t = track();
  let found = trigger.querySelector<HTMLElement>('.cz-select-value');
  if (!found) {
    found = document.createElement('span');
    found.className = 'cz-select-value';
    trigger.prepend(t.made(found));
  }
  const words = found;
  const input = root.querySelector<HTMLInputElement>(':scope > input[type="hidden"]');
  const proxy = requiredProxy(root, trigger, t);
  const placeholder = root.dataset.placeholder;
  // The option chosen, and the value in force: an option's, or one the hidden input names whose option has not come.
  let current: HTMLElement | null = null;
  let value = '';

  // Marks the chosen option, writes its words on the trigger and its value in the form. These are the select's value,
  // so they stay when the behaviour is undone, as a native select keeps its choice.
  const show = (
    option: HTMLElement | null,
    quiet: boolean,
    named = option && core ? core.value(option) : '',
  ): string => {
    const before = words.textContent ?? '';
    for (const other of core?.options() ?? []) {
      const chosen = String(other === option);
      if (other.getAttribute('aria-selected') !== chosen) other.setAttribute('aria-selected', chosen);
    }
    current = option;
    value = named;
    words.textContent = option && core ? core.label(option) : (placeholder ?? '');
    words.toggleAttribute('data-placeholder', !option);
    if (input && input.value !== named) input.value = named;
    // The stand-in's default too, so a form reset leaves it holding the choice it shows.
    if (proxy) proxy.defaultValue = proxy.value = named;
    if (!quiet) swapLabel(words, before);
    return named;
  };
  const choose = (option: HTMLElement | null, quiet = false): void => {
    if (option === current) return;
    emit<SelectChangeDetail>(root, 'cz:change', { value: show(option, quiet) });
  };
  const core = listbox(root, {
    trigger,
    anchor: trigger,
    pick: (option, keyboard) => {
      core?.activate(option, false);
      choose(option, keyboard);
      core?.close(true);
    },
    changed: () => arrived(),
  });
  if (!core) {
    t();
    return noop;
  }
  nameTrigger(trigger, words, core.list, t);
  const byValue = (named: string): HTMLElement | null =>
    core.options().find((option) => core.value(option) === named) ?? null;
  const firstOption = (): HTMLElement | null => core.options()[first(core.model())] ?? null;
  const markedOption = (): HTMLElement | null =>
    core.options().find((option) => option.getAttribute('aria-selected') === 'true') ?? null;

  // What is chosen now: the option marked chosen, else the one the hidden input names, else the first option unless a
  // placeholder waits for a choice. The first time, that is also what a reset goes back to.
  const marked = markedOption();
  const named = input?.value ?? '';
  if (marked) show(marked, true);
  else if (named) show(byValue(named), true, named);
  else show(placeholder === undefined ? firstOption() : null, true);
  if (!firsts.has(root))
    firsts.set(root, marked ? core.value(marked) : named || (placeholder === undefined ? null : ''));
  const reset = (): void => {
    const head = firstOption();
    const kept = firsts.get(root) ?? (head ? core.value(head) : '');
    const option = kept ? byValue(kept) : null;
    if (option || !kept) choose(option, true);
    else show(null, true, kept);
  };

  // Options that arrive later, or come again as new elements, take up the value in force. With none in force, one
  // marked chosen is taken, or without a placeholder the first.
  function arrived(): void {
    if (!core || (current && core.list.contains(current))) return;
    const option = value ? byValue(value) : (markedOption() ?? (placeholder === undefined ? firstOption() : null));
    if (option) show(option, true);
  }

  const controller = new AbortController();
  const { signal } = controller;
  // A hidden input keeps its value through a form reset, so the select puts back the option chosen at first.
  let resetting = 0;
  trigger.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(reset);
    },
    { signal },
  );
  // The page set it, so it is told nothing, as a native select tells nothing. A value whose option has not come waits.
  root.addEventListener(
    'cz:value-set',
    (event) => {
      if (event.target !== root) return;
      const set = String((event as CustomEvent<unknown>).detail ?? '');
      show(set ? byValue(set) : null, true, set);
    },
    { signal },
  );
  proxy?.addEventListener('focus', () => trigger.focus(), { signal });
  // The hidden input follows the trigger when a page disables or enables it, so a disabled select sends nothing.
  const sync = (): void => {
    if (input) t.attr(input, 'disabled', trigger.disabled ? '' : null);
    if (proxy) t.attr(proxy, 'disabled', trigger.disabled ? '' : null);
  };
  const switched = new MutationObserver(sync);
  switched.observe(trigger, { attributeFilter: ['disabled'] });
  sync();
  return combine([
    t,
    () => controller.abort(),
    () => window.clearTimeout(resetting),
    () => switched.disconnect(),
    core.destroy,
  ]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-select', attach: select };
