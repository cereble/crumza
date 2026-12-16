import { closest, combine, emit, noop } from '../lib/dom.ts';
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

/**
 * A multi select: `.cz-multi-select` around a `.cz-multi-select-field`, which holds a `.cz-multi-select-trigger`
 * button with `role="combobox"` and a chip for each chosen option, and the select's `.cz-select-popup` with a
 * `.cz-select-list` that has `aria-multiselectable="true"`. Enter, Space or a click toggles the option in hand and the
 * list stays open; Tab reaches Select all and Clear, and Escape, a press outside or focus leaving the select closes it.
 * A chip's remove button, or Backspace on the trigger for the last chip, takes a value off. Chips pop in, slide and shrink away as the chip input's do. With `data-name`, each
 * value goes with a form as a hidden input in its chip, and a form reset puts back the first ones. `data-search` adds
 * a search, and `data-actions` adds Select all and Clear under the options. Every change fires `cz:change` with the
 * values, and a status line tells a screen reader how many are chosen.
 */
export function multiSelect(root: HTMLElement): Disposer {
  const field = root.querySelector<HTMLElement>(':scope > .cz-multi-select-field');
  const trigger = field?.querySelector<HTMLButtonElement>(':scope > .cz-multi-select-trigger');
  if (!field || !trigger) return noop;
  const made: Element[] = [];
  let words = trigger.querySelector<HTMLElement>('.cz-select-value');
  if (!words) {
    words = document.createElement('span');
    words.className = 'cz-select-value';
    trigger.prepend(words);
  }
  const text = words;
  const placeholder = root.dataset.placeholder ?? '';
  const countWords = (count: number): string =>
    (root.dataset.countLabel ?? '{count} chosen').replace('{count}', String(count));
  const removeWords = (label: string): string =>
    (root.dataset.removeLabel ?? 'Remove {label}').replace('{label}', () => label);
  const hadProxy = root.querySelector(':scope > .cz-select-proxy') !== null;
  const proxy = requiredProxy(root, trigger);
  let status = root.querySelector<HTMLElement>(':scope > [role="status"]');
  if (!status) {
    status = document.createElement('span');
    status.className = 'cz-sr';
    status.setAttribute('role', 'status');
    root.append(status);
    made.push(status);
  }
  const said = status;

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
  });
  if (!core) return noop;
  nameTrigger(trigger, text, core.list);
  const optionOf = (value: string): HTMLElement | undefined =>
    core.options().find((option) => core.value(option) === value);
  const labelOf = (value: string): string => {
    const option = optionOf(value);
    return option ? core.label(option) : value;
  };

  const make = (value: string): HTMLElement => {
    const label = labelOf(value);
    const chip = document.createElement('span');
    chip.className = 'cz-chip-input-item';
    chip.dataset.value = value;
    const name = document.createElement('span');
    name.className = 'cz-chip-input-value';
    name.textContent = label;
    const remove = document.createElement('button');
    remove.className = 'cz-chip-input-remove';
    remove.type = 'button';
    remove.tabIndex = -1;
    remove.setAttribute('aria-label', removeWords(label));
    remove.innerHTML = ICON;
    chip.append(name, remove);
    if (root.dataset.name) {
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = root.dataset.name;
      hidden.value = value;
      // It belongs to the trigger's form, also one named with form="".
      const form = trigger.getAttribute('form');
      if (form) hidden.setAttribute('form', form);
      chip.append(hidden);
    }
    return chip;
  };

  // The options, the words, the remove buttons and the form follow the chips.
  const sync = (): void => {
    const now = values();
    for (const option of core.options()) {
      option.setAttribute('aria-selected', String(now.includes(core.value(option))));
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
  // Lays the chips out as `next`, moving each from where it was, and tells the page.
  const set = (next: readonly string[], announce = true): void => {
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
    if (announce) said.textContent = countWords(next.length);
    emit<MultiSelectDetail>(root, 'cz:change', { value: [...next] });
  };

  // What is chosen at first: the chips in the markup, then any option marked chosen that has no chip yet.
  const marked = core
    .options()
    .filter((option) => option.getAttribute('aria-selected') === 'true')
    .map((option) => core.value(option));
  const initial = [...values(), ...marked.filter((value) => !values().includes(value))];
  for (const value of initial.slice(values().length)) field.append(make(value));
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
    for (const [action, label] of [
      ['all', root.dataset.selectAllLabel ?? 'Select all'],
      ['clear', root.dataset.clearLabel ?? 'Clear'],
    ] as const) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cz-button';
      button.dataset.variant = 'ghost';
      button.dataset.size = 'sm';
      button.dataset.action = action;
      button.textContent = label;
      actions.append(button);
    }
    core.popup.append(actions);
    made.push(actions);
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
      resetting = window.setTimeout(() => set(initial, false));
    },
    { signal },
  );
  proxy?.addEventListener('focus', () => trigger.focus(), { signal });
  const switched = new MutationObserver(sync);
  switched.observe(trigger, { attributeFilter: ['disabled'] });
  return combine([
    () => controller.abort(),
    () => window.clearTimeout(resetting),
    () => switched.disconnect(),
    core.destroy,
    () => {
      if (!hadProxy) proxy?.remove();
      for (const part of made) part.remove();
    },
  ]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-multi-select', attach: multiSelect };
