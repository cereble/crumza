import { announce } from '../lib/announce.ts';
import { closest, combine, emit, label, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { measure, settle } from './chip-list.ts';
import { chooseAll, clearAll, removable, toggle } from './option-list.ts';
import { listbox, nameTrigger, requiredProxy } from './select.ts';

/** What `cz:change` carries from a multi select: every chosen value, in the order the chips show them. */
export interface MultiSelectDetail {
  readonly value: string[];
}

const CHIP = '.cz-chip-input-item';
const ICON = '<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';

// The values each multi select chose at first, kept past its disposer, so one that leaves the page and comes back
// still resets to them, not to what was chosen since.
const firsts = new WeakMap<HTMLElement, readonly string[]>();

/**
 * A multi select: `.cz-multi-select` around a `.cz-multi-select-field`, which holds a `.cz-multi-select-trigger`
 * button with `role="combobox"` and a chip for each chosen option, and the select's `.cz-select-popup` with a
 * `.cz-select-list` that has `aria-multiselectable="true"`. Enter, Space or a click toggles the option in hand and the
 * list stays open; Tab reaches Select all and Clear, and Escape, a press outside or focus leaving the select closes it.
 * A chip's remove button, or Backspace on the trigger for the last chip, takes a value off. Chips pop in, slide and
 * shrink away as the chip input's do. With `data-name`, each value goes with a form as a hidden input in its chip, and
 * a form reset puts back the first ones. `data-search` adds a search, and `data-actions` adds Select all and Clear
 * under the options. The words come from the page: `data-label-count` ("{count} chosen") on the trigger and said
 * after each change, `data-label-remove` ("Remove {label}") for a chip's button, and `data-label-search`,
 * `data-label-empty`, `data-label-select-all` and `data-label-clear`. Every change fires `cz:change` with the values;
 * dispatch `cz:value-set` with a list of values as detail to set them from outside.
 */
export function multiSelect(root: HTMLElement): Disposer {
  const field = root.querySelector<HTMLElement>(':scope > .cz-multi-select-field');
  const trigger = field?.querySelector<HTMLButtonElement>(':scope > .cz-multi-select-trigger');
  if (!field || !trigger) return noop;
  const t = track();
  let found = trigger.querySelector<HTMLElement>('.cz-select-value');
  if (!found) {
    found = document.createElement('span');
    found.className = 'cz-select-value';
    trigger.prepend(t.made(found));
  }
  const text = found;
  const placeholder = root.dataset.placeholder ?? '';
  const countWords = (count: number): string => label(root, 'count', { count });
  const removeWords = (name: string): string => label(root, 'remove', { label: name });
  const proxy = requiredProxy(root, trigger, t);

  const chips = (): HTMLElement[] => [...field.querySelectorAll<HTMLElement>(`:scope > ${CHIP}:not([data-leaving])`)];
  const chipValue = (chip: HTMLElement): string =>
    chip.dataset.value ?? chip.querySelector('.cz-chip-input-value')?.textContent?.trim() ?? '';
  const values = (): string[] => chips().map(chipValue);
  const core = listbox(root, {
    trigger,
    anchor: field,
    pick: (option) => {
      core?.activate(option, false);
      set(toggle(values(), core?.value(option) ?? ''));
    },
    changed: () => {
      for (const chip of chips()) if (unnamed.has(chip)) name(chip);
      sync();
    },
  });
  if (!core) {
    t();
    return noop;
  }
  nameTrigger(trigger, text, core.list, t);
  const optionOf = (value: string): HTMLElement | undefined =>
    core.options().find((option) => core.value(option) === value);

  // The chips made here whose option has not come: they show their value until it does.
  const unnamed = new WeakSet<HTMLElement>();
  // Writes a chip's words, from its option, on the chip and its remove button.
  const name = (chip: HTMLElement): void => {
    const value = chipValue(chip);
    const option = optionOf(value);
    const words = option ? core.label(option) : value;
    const text = chip.querySelector('.cz-chip-input-value');
    if (text) text.textContent = words;
    chip.querySelector('.cz-chip-input-remove')?.setAttribute('aria-label', removeWords(words));
    if (option) unnamed.delete(chip);
    else unnamed.add(chip);
  };
  const make = (value: string): HTMLElement => {
    const chip = document.createElement('span');
    chip.className = 'cz-chip-input-item';
    chip.dataset.value = value;
    const words = document.createElement('span');
    words.className = 'cz-chip-input-value';
    const remove = document.createElement('button');
    remove.className = 'cz-chip-input-remove';
    remove.type = 'button';
    remove.tabIndex = -1;
    remove.innerHTML = ICON;
    chip.append(words, remove);
    name(chip);
    if (root.dataset.name) {
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = root.dataset.name;
      hidden.value = value;
      hidden.disabled = trigger.disabled;
      // It belongs to the trigger's form, also one named with form="".
      const form = trigger.getAttribute('form');
      if (form) hidden.setAttribute('form', form);
      chip.append(hidden);
    }
    return chip;
  };

  // The options, the words, the remove buttons and the form follow the chips: the select's value, which stays when
  // the behaviour is undone.
  const sync = (): void => {
    const now = values();
    for (const option of core.options()) {
      const chosen = String(now.includes(core.value(option)));
      if (option.getAttribute('aria-selected') !== chosen) option.setAttribute('aria-selected', chosen);
    }
    text.textContent = now.length > 0 ? countWords(now.length) : placeholder;
    text.toggleAttribute('data-placeholder', now.length === 0);
    if (proxy) {
      // The stand-in's default too, so a form reset leaves it holding the values the chips show.
      proxy.defaultValue = proxy.value = now.join(',');
      proxy.disabled = trigger.disabled;
    }
    const model = core.model();
    for (const chip of chips()) {
      const remove = chip.querySelector<HTMLButtonElement>('.cz-chip-input-remove');
      if (remove) remove.disabled = trigger.disabled || !removable(model, chipValue(chip));
      for (const hidden of chip.querySelectorAll<HTMLInputElement>('input[type="hidden"]')) {
        hidden.disabled = trigger.disabled;
      }
    }
  };
  // Lays the chips out as `next`, moving each from where it was; `speak` says how many are chosen, and `tell` fires
  // cz:change.
  const set = (next: readonly string[], speak = true, tell = true): void => {
    const now = values();
    if (now.length === next.length && now.every((value, i) => value === next[i])) return;
    const before = measure(field);
    const kept = new Map(chips().map((chip) => [chipValue(chip), chip]));
    for (const value of next) {
      field.append(kept.get(value) ?? make(value));
      kept.delete(value);
    }
    for (const chip of kept.values()) chip.remove();
    settle(field, before);
    sync();
    if (speak) {
      const said = countWords(next.length);
      announce(said);
    }
    if (tell) emit<MultiSelectDetail>(root, 'cz:change', { value: [...next] });
  };

  // What is chosen now: the chips in the markup, then any option marked chosen that has no chip yet. The first time,
  // that is also what a reset goes back to.
  const marked = core
    .options()
    .filter((option) => option.getAttribute('aria-selected') === 'true')
    .map((option) => core.value(option));
  const now = [...values(), ...marked.filter((value) => !values().includes(value))];
  for (const value of now.slice(values().length)) field.append(make(value));
  if (!firsts.has(root)) firsts.set(root, now);
  sync();

  const controller = new AbortController();
  const { signal } = controller;
  // A remove button leaves focus where it is; Backspace on the trigger takes the last chip off.
  field.addEventListener(
    'mousedown',
    (event) => {
      if (closest(event.target, '.cz-chip-input-remove')) event.preventDefault();
    },
    { signal },
  );
  field.addEventListener(
    'click',
    (event) => {
      const chip = closest(event.target, '.cz-chip-input-remove')?.closest<HTMLElement>(CHIP);
      if (!chip || trigger.disabled || chip.parentElement !== field || chip.hasAttribute('data-leaving')) return;
      set(values().filter((value) => value !== chipValue(chip)));
    },
    { signal },
  );
  trigger.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Backspace' || event.repeat || event.defaultPrevented) return;
      const model = core.model();
      const last = values().findLast((value) => removable(model, value));
      if (last === undefined) return;
      event.preventDefault();
      set(values().filter((value) => value !== last));
    },
    { signal },
  );
  // Select all and Clear act on the options a search shows.
  if ('actions' in root.dataset && !core.popup.querySelector('.cz-select-actions')) {
    const actions = document.createElement('div');
    actions.className = 'cz-select-actions';
    for (const [action, name] of [
      ['all', label(root, 'select-all')],
      ['clear', label(root, 'clear')],
    ] as const) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cz-button';
      button.dataset.variant = 'ghost';
      button.dataset.size = 'sm';
      button.dataset.action = action;
      button.textContent = name;
      actions.append(button);
    }
    core.popup.append(t.made(actions));
  }
  core.popup.addEventListener(
    'click',
    (event) => {
      const action = closest(event.target, '.cz-select-actions [data-action]')?.dataset.action;
      if (!action) return;
      const model = core.model();
      set(action === 'all' ? chooseAll(model, values(), core.shown()) : clearAll(model, values(), core.shown()));
    },
    { signal },
  );
  // A form reset puts back the values chosen at first.
  let resetting = 0;
  trigger.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(() => set(firsts.get(root) ?? [], false));
    },
    { signal },
  );
  // The page set them, so it is told nothing, and nothing is said.
  root.addEventListener(
    'cz:value-set',
    (event) => {
      if (event.target !== root) return;
      const { detail } = event as CustomEvent<readonly unknown[] | string | null>;
      set([...new Set([detail ?? []].flat().map(String))], false, false);
    },
    { signal },
  );
  proxy?.addEventListener('focus', () => trigger.focus(), { signal });
  const switched = new MutationObserver(sync);
  switched.observe(trigger, { attributeFilter: ['disabled'] });
  return combine([
    t,
    () => controller.abort(),
    () => window.clearTimeout(resetting),
    () => switched.disconnect(),
    core.destroy,
  ]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-multi-select', attach: multiSelect };
