import { announce } from '../lib/announce.ts';
import { closest, combine, emit, label, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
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

// The chips each field held at first, kept past its disposer, so a field that leaves the page and comes back still
// resets to them, not to the chips added since.
const firsts = new WeakMap<HTMLElement, readonly string[]>();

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
 * Every change fires `cz:change` with the values; dispatch `cz:value-set` with a list of values as detail to set them
 * from outside. With `data-validate="email"`, or `options.validate`, wrong values
 * are marked `data-invalid` and the input `aria-invalid`. With `data-name`, each chip goes with the input's form as a
 * hidden input of that name, and not while the input is disabled. The words come from the page, with `{value}` for
 * the chip's value: `data-label-remove` names a remove button, `data-label-invalid` a wrong chip's, and
 * `data-label-added` and `data-label-removed` are said as chips come and go. Remove buttons are off while the input is
 * disabled or read-only, and a read-only field keeps its chips: Backspace and paste change nothing, and its values
 * still go with the form.
 */
export function chipInput(root: HTMLElement, options: ChipInputOptions = {}): Disposer {
  const input = root.querySelector<HTMLInputElement>(':scope > input:not([type="hidden"])');
  if (!input) return noop;
  const t = track();
  const separators = separatorsOf(root);
  const check = options.validate ?? (root.dataset.validate === 'email' ? isEmail : undefined);
  const required = input.required;
  const items = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(`:scope > ${ITEM}:not([data-leaving])`)];
  const chipValue = (item: HTMLElement): string =>
    item.dataset.value ?? item.querySelector('.cz-chip-input-value')?.textContent?.trim() ?? '';
  const values = (): string[] => items().map(chipValue);
  if (!firsts.has(root)) firsts.set(root, values());
  // Whether aria-invalid is this field's own doing, so it never clears one the page set.
  let marked = false;
  const removeName = (value: string): string => label(root, 'remove', { value });
  const wrongName = (value: string): string => label(root, 'invalid', { value }) || removeName(value);
  // The remove buttons this field named as wrong, which get their plain name back once their chip is right.
  const flagged = new WeakSet<HTMLButtonElement>();
  // A disabled or read-only field keeps its chips; a read-only one still sends them with its form.
  const locked = (): boolean => input.disabled || input.readOnly;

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
      hidden.disabled = input.disabled;
      // It goes with the input's form, also one named with form="".
      const form = input.getAttribute('form');
      if (form) hidden.setAttribute('form', form);
      item.append(hidden);
    }
    return item;
  };

  // Wrong chips are marked, and the input is invalid while there is one. A required field asks for a chip. Every
  // remove button, the first markup's too, is named for its chip's state, and it and its chip's value are off while
  // the input is disabled.
  const sync = (): void => {
    let wrong = false;
    for (const item of items()) {
      const value = chipValue(item);
      const bad = check !== undefined && !check(value);
      if (item.hasAttribute('data-invalid') !== bad) t.attr(item, 'data-invalid', bad ? '' : null);
      const remove = item.querySelector<HTMLButtonElement>('.cz-chip-input-remove');
      if (remove) {
        if (bad) {
          t.attr(remove, 'aria-label', wrongName(value));
          flagged.add(remove);
        } else if (flagged.delete(remove)) t.attr(remove, 'aria-label', removeName(value));
        if (remove.disabled !== locked()) t.attr(remove, 'disabled', locked() ? '' : null);
      }
      for (const hidden of item.querySelectorAll<HTMLInputElement>('input[type="hidden"]')) {
        if (hidden.disabled !== input.disabled) t.attr(hidden, 'disabled', input.disabled ? '' : null);
      }
      wrong ||= bad;
    }
    if (wrong) {
      t.attr(input, 'aria-invalid', 'true');
      marked = true;
    } else if (marked) {
      t.attr(input, 'aria-invalid', null);
      marked = false;
    }
    if (required) t.attr(input, 'required', items().length === 0 ? '' : null);
  };

  // Each chip that comes or goes is said, in the page's words.
  const say = (words: string): void => announce(words);
  const change = (edit: () => void, tell = true): void => {
    const before = measure(root);
    edit();
    settle(root, before);
    sync();
    if (tell) emit<ChipInputDetail>(root, 'cz:change', { value: values() });
  };
  // Lays the chips out as these values, in their order, keeping the chips it has for any of them.
  const lay = (next: readonly string[]): void => {
    const kept = new Map(items().map((item) => [chipValue(item), item]));
    for (const value of next) {
      input.before(kept.get(value) ?? make(value));
      kept.delete(value);
    }
    for (const item of kept.values()) item.remove();
  };
  const add = (text: string): void => {
    const current = values();
    const next = addValues(current, splitValues(text, separators));
    if (next === current) return;
    const added = next.slice(current.length);
    change(() => {
      for (const value of added) input.before(make(value));
    });
    for (const value of added) say(label(root, 'added', { value }));
  };
  const take = (item: HTMLElement): void => {
    const value = chipValue(item);
    change(() => item.remove());
    say(label(root, 'removed', { value }));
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
      } else if (event.key === 'Backspace' && input.value === '' && !event.repeat && !locked()) {
        // Held down to erase the text, Backspace stops at the chips: only a fresh press takes the last one off.
        const last = items().at(-1);
        if (!last) return;
        event.preventDefault();
        take(last);
      }
    },
    { signal },
  );
  input.addEventListener(
    'paste',
    (event) => {
      if (event.defaultPrevented || locked()) return;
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
      if (!item || locked() || item.parentElement !== root || item.hasAttribute('data-leaving')) return;
      input.focus();
      take(item);
    },
    { signal },
  );
  // A form reset brings back the first chips, in their order, and the input empties itself.
  let resetting = 0;
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(() => {
        const first = firsts.get(root) ?? [];
        if (values().join('\n') !== first.join('\n')) change(() => lay(first));
      });
    },
    { signal },
  );
  // The page set them, so it is told nothing, and nothing is said. Text being typed stays.
  root.addEventListener(
    'cz:value-set',
    (event) => {
      if (event.target !== root) return;
      const { detail } = event as CustomEvent<readonly unknown[] | string | null>;
      const next = addValues([], [detail ?? []].flat().map(String));
      change(() => lay(next), false);
    },
    { signal },
  );
  // The remove buttons and the values follow the input when a page disables, enables or locks it later.
  const switched = new MutationObserver(sync);
  switched.observe(input, { attributeFilter: ['disabled', 'readonly'] });
  sync();
  return combine([t, () => controller.abort(), () => window.clearTimeout(resetting), () => switched.disconnect()]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-chip-input', attach: (element) => chipInput(element) };
