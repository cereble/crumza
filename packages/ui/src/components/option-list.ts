/*
 * A select's options as data: what a search shows, where typing lands, which option the keys move to, and how a multi
 * select adds and takes off values. Shared by the select, the multi select and the combobox, in React and plain HTML.
 * The option types are public, as the components' props use them; the functions are the select family's own and may
 * change.
 */

/** One option: what it stands for, the words it shows, and whether it can be chosen. */
export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean | undefined;
}

/** Options under a heading. */
export interface SelectGroup {
  readonly label: string;
  readonly options: readonly SelectOption[];
}

/** An option, or a group of them. */
export type SelectItem = SelectOption | SelectGroup;

export const isGroup = (item: SelectItem): item is SelectGroup => 'options' in item;

/** Every option in order, out of its group. */
export const flatten = (items: readonly SelectItem[]): SelectOption[] =>
  items.flatMap((item) => (isGroup(item) ? item.options : [item]));

/** The words for a value: its option's label, or the value itself when no option has it. */
export const labelFor = (options: readonly SelectOption[], value: string): string =>
  options.find((option) => option.value === value)?.label ?? value;

/** Where typed text matches a label, ignoring case and the spaces around it: the index it starts at, or -1. */
export function matchAt(label: string, query: string): number {
  const typed = query.trim().toLowerCase();
  return typed === '' ? -1 : label.toLowerCase().indexOf(typed);
}

/** Which options a search shows: every one while nothing is typed, otherwise those whose label holds the text. */
export function shownFor(options: readonly SelectOption[], query: string): boolean[] {
  const typed = query.trim();
  return options.map((option) => typed === '' || matchAt(option.label, typed) >= 0);
}

/** The options the keys and the pointer can land on, by index: enabled, and shown when `shown` is given. */
function usable(options: readonly SelectOption[], shown?: readonly boolean[]): number[] {
  const found: number[] = [];
  options.forEach((option, i) => {
    if (!option.disabled && (shown?.[i] ?? true)) found.push(i);
  });
  return found;
}

/**
 * The option `by` usable options on from `from`, or back when `by` is negative, stopping at either end. From -1, with
 * nothing in hand, a step on lands on the first option and a step back on the last. -1 when none can be used.
 */
export function step(options: readonly SelectOption[], from: number, by: number, shown?: readonly boolean[]): number {
  const list = usable(options, shown);
  if (list.length === 0) return -1;
  const at = list.indexOf(from);
  let to: number;
  if (at >= 0) to = at + by;
  else if (from < 0) to = by > 0 ? by - 1 : list.length + by;
  else {
    // From an option that cannot be used, such as one a search hides: count from where it would sit.
    const before = list.filter((i) => i < from).length;
    to = by > 0 ? before + by - 1 : before + by;
  }
  return list[Math.max(0, Math.min(list.length - 1, to))] ?? -1;
}

/** The first usable option, or -1. */
export const first = (options: readonly SelectOption[], shown?: readonly boolean[]): number =>
  step(options, -1, 1, shown);

/** The last usable option, or -1. */
export const last = (options: readonly SelectOption[], shown?: readonly boolean[]): number =>
  step(options, -1, -1, shown);

/** How long a pause between keys starts a new word for typing to an option, in milliseconds. */
export const TYPING_PAUSE = 500;

/** What has been typed so far: a key soon after the last one carries the word on; after a pause it starts anew. */
export const typedSoFar = (word: string, key: string, gap: number): string => (gap > TYPING_PAUSE ? key : word + key);

/**
 * Where typing lands: the next usable option whose label starts with the typed text, from `from` round to it again.
 * One letter typed over and over goes round the options that start with it, from the one after `from`; longer text
 * stays on `from` while it still matches. -1 when no option does.
 */
export function typeahead(
  options: readonly SelectOption[],
  typed: string,
  from: number,
  shown?: readonly boolean[],
): number {
  const text = typed.toLowerCase();
  const lead = text.charAt(0);
  if (lead === '') return -1;
  const repeated = [...text].every((char) => char === lead);
  const word = repeated ? lead : text;
  const count = options.length;
  const start = repeated ? from + 1 : Math.max(0, from);
  for (let k = 0; k < count; k++) {
    const i = (((start + k) % count) + count) % count;
    const option = options[i];
    if (!option || option.disabled || shown?.[i] === false) continue;
    if (option.label.trim().toLowerCase().startsWith(word)) return i;
  }
  return -1;
}

/** The values with `value` taken off when it is there, or added after the rest when it is not. */
export const toggle = (values: readonly string[], value: string): string[] =>
  values.includes(value) ? values.filter((other) => other !== value) : [...values, value];

/** Every shown option that can be chosen and is not yet, added after the values already chosen, in the list's order. */
export function chooseAll(
  options: readonly SelectOption[],
  values: readonly string[],
  shown?: readonly boolean[],
): string[] {
  const added = usable(options, shown)
    .map((i) => options[i]?.value ?? '')
    .filter((value) => !values.includes(value));
  return [...values, ...added];
}

/**
 * The values without those of the shown options that can be chosen. A chosen option that is disabled, or hidden by a
 * search, stays chosen.
 */
export function clearAll(
  options: readonly SelectOption[],
  values: readonly string[],
  shown?: readonly boolean[],
): string[] {
  const off = new Set(usable(options, shown).map((i) => options[i]?.value));
  return values.filter((value) => !off.has(value));
}

/** True when a chosen value can be taken off: its option is not disabled. */
export const removable = (options: readonly SelectOption[], value: string): boolean =>
  !options.find((option) => option.value === value)?.disabled;

/** What a combobox holds: a value and the words its field shows for it. No words means its option has not come yet. */
export type Choice = Pick<SelectOption, 'value' | 'label'>;

/** Nothing chosen. */
export const NO_CHOICE: Choice = { value: '', label: '' };

/**
 * What a combobox settles on as its field is left with `typed` in it, so the field never shows what it does not hold.
 * Words that are an option's become that option; any others give way to the choice in force. An emptied field has no
 * value, unless it is empty only because the option of its value has not come yet.
 */
export function settledOn(options: readonly SelectOption[], typed: string, now: Choice): Choice {
  const words = typed.trim().toLowerCase();
  if (words === '') return now.label === '' ? now : NO_CHOICE;
  // The choice in force comes first, so of two options with the same words the chosen one stays.
  if (words === now.label.trim().toLowerCase()) return now;
  const named = options.find((option) => !option.disabled && option.label.trim().toLowerCase() === words);
  return named ? { value: named.value, label: named.label } : now;
}
