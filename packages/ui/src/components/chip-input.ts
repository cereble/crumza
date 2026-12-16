import { closest, composing, emit, noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { addValues, isEmail, measure, SEPARATORS, settle, splitDraft, splitValues } from './chip-list.ts';

export interface ChipInputOptions {
  /** Which values are good; true for a good one. Without it, `data-validate="email"` asks for the email check. */
  readonly validate?: (value: string) => boolean;
}

/** What `cz:change` carries: every chip's value, in order. */
export interface ChipInputDetail {
  readonly value: string[];
}

const ITEM = '.cz-chip-input-item';
const ICON = '<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
// A wrong chip says so in its remove button's name, so a screen reader hears what the colour shows.
const WRONG = ', not valid';

/** The separators a field asks for in data-separators: each character, and Enter where the word is there. */
function separatorsOf(root: HTMLElement): readonly string[] {
  const asked = root.dataset.separators;
  if (asked === undefined) return SEPARATORS;
  const keys = [...new Set(asked.replace('Enter', ''))];
  return asked.includes('Enter') ? [...keys, 'Enter'] : keys;
}

/**
 * A chip input: `.cz-chip-input` around an input, with any first chips before it. Typing a separator (comma,
 * semicolon, space or Enter, or the characters in `data-separators`) or leaving the field makes a chip of the text
 * before it; a pasted list becomes chips at once; Backspace in an empty input takes the last chip off, and a chip's
 * remove button takes that one off. Each value appears once, compared without case. Enter never sends the form.
 * Every change fires `cz:change` with the values. With `data-validate="email"`, or `options.validate`, wrong values
 * are marked `data-invalid` and the input `aria-invalid`. With `data-name`, each chip goes with the form as a hidden
 * input of that name. Remove buttons are named from `data-remove-label`, where {value} is the chip's value, and a wrong
 * chip's name ends in ", not valid". They are off while the input is disabled.
 */
export function chipInput(root: HTMLElement, options: ChipInputOptions = {}): Disposer {
  const input = root.querySelector<HTMLInputElement>(':scope > input:not([type="hidden"])');
  if (!input) return noop;
  const separators = separatorsOf(root);
  const check = options.validate ?? (root.dataset.validate === 'email' ? isEmail : undefined);
  const required = input.required;
  const items = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(`:scope > ${ITEM}:not([data-leaving])`)];
  const chipValue = (item: HTMLElement): string =>
    item.dataset.value ?? item.querySelector('.cz-chip-input-value')?.textContent?.trim() ?? '';
  const values = (): string[] => items().map(chipValue);
  const first = values();
  // Whether aria-invalid is this field's own doing, so it never clears one the page set.
  let marked = false;
  const removeName = (value: string): string =>
    (root.dataset.removeLabel ?? 'Remove {value}').replace('{value}', () => value);

  const make = (value: string): HTMLElement => {
    const item = document.createElement('span');
    item.className = 'cz-chip-input-item';
    item.dataset.value = value;
    const text = document.createElement('span');
    text.className = 'cz-chip-input-value';
    text.textContent = value;
    const remove = document.createElement('button');
    remove.className = 'cz-chip-input-remove';
    remove.type = 'button';
    remove.setAttribute('aria-label', removeName(value));
    remove.innerHTML = ICON;
    item.append(text, remove);
    if (root.dataset.name) {
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = root.dataset.name;
      hidden.value = value;
      item.append(hidden);
    }
    return item;
  };

  // Wrong chips are marked, and the input is invalid while there is one. A required field asks for a chip. Every
  // remove button, the first markup's too, is named for its chip's state and is off while the input is disabled.
  const sync = (): void => {
    let wrong = false;
    for (const item of items()) {
      const value = chipValue(item);
      const bad = check !== undefined && !check(value);
      item.toggleAttribute('data-invalid', bad);
      const remove = item.querySelector<HTMLButtonElement>('.cz-chip-input-remove');
      if (remove) {
        const named = remove.getAttribute('aria-label') ?? removeName(value);
        const base = named.endsWith(WRONG) ? named.slice(0, -WRONG.length) : named;
        remove.setAttribute('aria-label', bad ? `${base}${WRONG}` : base);
        remove.disabled = input.disabled;
      }
      wrong ||= bad;
    }
    if (wrong) {
      input.setAttribute('aria-invalid', 'true');
      marked = true;
    } else if (marked) {
      input.removeAttribute('aria-invalid');
      marked = false;
    }
    if (required) input.required = items().length === 0;
  };

  const change = (edit: () => void): void => {
    const before = measure(root);
    edit();
    settle(root, before);
    sync();
    emit<ChipInputDetail>(root, 'cz:change', { value: values() });
  };
  const add = (text: string): void => {
    const current = values();
    const next = addValues(current, splitValues(text, separators));
    if (next === current) return;
    change(() => {
      for (const value of next.slice(current.length)) input.before(make(value));
    });
  };
  // Takes text out of the input and makes chips of it.
  const commit = (text: string): void => {
    input.value = '';
    add(text);
  };

  // Text an input method is still composing, such as pinyin with spaces in it, is split once it is committed.
  const split = (): void => {
    const { done, rest } = splitDraft(input.value, separators);
    if (rest === input.value) return;
    input.value = rest;
    add(done);
  };

  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener(
    'input',
    (event) => {
      if (!(event as InputEvent).isComposing) split();
    },
    { signal },
  );
  input.addEventListener('compositionend', split, { signal });
  input.addEventListener(
    'keydown',
    (event) => {
      if (event.defaultPrevented || composing(event)) return;
      if (event.key === 'Enter') {
        // Enter makes a chip and never sends the form: the form's own button does.
        event.preventDefault();
        if (separators.includes('Enter')) commit(input.value);
      } else if (event.key === 'Backspace' && input.value === '' && !event.repeat) {
        // Held down to erase the text, Backspace stops at the chips: only a fresh press takes the last one off.
        const last = items().at(-1);
        if (!last) return;
        event.preventDefault();
        change(() => last.remove());
      }
    },
    { signal },
  );
  input.addEventListener(
    'paste',
    (event) => {
      if (event.defaultPrevented) return;
      const text = event.clipboardData?.getData('text') ?? '';
      const found = splitValues(text, separators);
      // One plain value goes in as text, to type on from.
      if (found.length === 1 && found[0] === text.trim()) return;
      event.preventDefault();
      const draft = input.value;
      const start = input.selectionStart ?? draft.length;
      const end = input.selectionEnd ?? draft.length;
      commit(`${draft.slice(0, start)}${text}${draft.slice(end)}`);
    },
    { signal },
  );
  input.addEventListener(
    'blur',
    () => {
      // Focus that leaves with the window comes back to the input, with its text still there.
      if (document.activeElement !== input) commit(input.value);
    },
    { signal },
  );
  root.addEventListener(
    'mousedown',
    (event) => {
      // A remove button leaves focus in the input, and the text in it stays.
      if (closest(event.target, '.cz-chip-input-remove')) event.preventDefault();
      // A press on the field's padding puts the caret in the input.
      else if (event.target === root && !input.disabled) {
        event.preventDefault();
        input.focus();
      }
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, '.cz-chip-input-remove')?.closest<HTMLElement>(ITEM);
      if (!item || input.disabled || item.parentElement !== root || item.hasAttribute('data-leaving')) return;
      input.focus();
      change(() => item.remove());
    },
    { signal },
  );
  // A form reset brings back the first chips, in their order, and the input empties itself.
  input.form?.addEventListener(
    'reset',
    () =>
      window.setTimeout(() => {
        if (values().join('\n') === first.join('\n')) return;
        change(() => {
          const kept = new Map(items().map((item) => [chipValue(item), item]));
          for (const value of first) {
            input.before(kept.get(value) ?? make(value));
            kept.delete(value);
          }
          for (const item of kept.values()) item.remove();
        });
      }),
    { signal },
  );
  // The remove buttons follow the input when a page disables or enables it later.
  const switched = new MutationObserver(sync);
  switched.observe(input, { attributeFilter: ['disabled'] });
  sync();
  return () => {
    controller.abort();
    switched.disconnect();
    input.required = required;
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-chip-input', attach: (element) => chipInput(element) };
