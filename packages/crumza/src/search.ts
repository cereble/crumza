// Finding items from the words people use: MCP search ranks with it, and an unknown name gets its suggestions here.
import { type CatalogEntry, ITEM_TYPES, type ItemType } from './schema.ts';

/** At most this many items in one answer: enough to choose from, and never the whole catalog. */
export const SEARCH_LIMIT = 50;

/** A kind of item as people write it, in the singular or the plural: icon or icons, component or components. */
export function kindNamed(given: string): ItemType | undefined {
  const wanted = given.trim().toLowerCase();
  return ITEM_TYPES.find((type) => type === wanted || `${type}s` === wanted || type === `${wanted}s`);
}

/** Words people use for a part, and the items Crumza calls it. */
export const SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  dropdown: ['menu', 'select'],
  notification: ['toast'],
  snackbar: ['toast'],
  'side nav': ['app-shell', 'sidebar'],
  sidenav: ['app-shell', 'sidebar'],
  navigation: ['app-shell', 'sidebar'],
  modal: ['dialog'],
  toggle: ['switch'],
  drawer: ['sheet'],
  autocomplete: ['combobox'],
  typeahead: ['combobox'],
  tag: ['chip-input'],
  tags: ['chip-input'],
  'tag input': ['chip-input'],
  'dark mode': ['theme-toggle'],
  loader: ['spinner'],
  loading: ['spinner', 'skeleton', 'progress'],
  grid: ['table', 'spreadsheet'],
  'data grid': ['table', 'spreadsheet'],
  datagrid: ['table', 'spreadsheet'],
  shortcut: ['kbd', 'command'],
  'keyboard shortcut': ['kbd', 'command'],
  hotkey: ['kbd', 'command'],
};

const NO_DATE_PICKER = 'Crumza has no date picker.';

/** Parts people ask for that Crumza does not have, and the line that says so. */
export const GAPS: Readonly<Record<string, string>> = {
  date: NO_DATE_PICKER,
  'date picker': NO_DATE_PICKER,
  datepicker: NO_DATE_PICKER,
  calendar: NO_DATE_PICKER,
};

const PHRASES = [...Object.keys(SYNONYMS), ...Object.keys(GAPS)]
  .filter((key) => key.includes(' '))
  .map((key) => key.split(' '));

export interface Term {
  readonly text: string;
  /** Items the term names through a synonym. */
  readonly names: readonly string[];
}

/** The query as terms: a phrase from the synonyms counts as one term, every other word as one of its own. */
export function terms(query: string): Term[] {
  const words = query
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
  const out: Term[] = [];
  for (let i = 0; i < words.length; ) {
    const phrase = PHRASES.find((parts) => parts.every((part, j) => words[i + j] === part));
    const text = phrase ? phrase.join(' ') : (words[i] ?? '');
    // Own keys only: "constructor" is no synonym, whatever every object inherits.
    out.push({ text, names: Object.hasOwn(SYNONYMS, text) ? (SYNONYMS[text] ?? []) : [] });
    i += phrase ? phrase.length : 1;
  }
  return out;
}

/** The line that says Crumza has no such part, when the query asks for a known gap. */
export function gap(query: readonly Term[]): string | undefined {
  // Own keys only, as with the synonyms.
  const asked = query.find((term) => Object.hasOwn(GAPS, term.text));
  return asked ? GAPS[asked.text] : undefined;
}

// Text as whole words: letters and digits, so "tag" is a word of "a tag input" but not of "instagram".
const wordsOf = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

// One word matches another whole, or as its plural: "menu" finds "menus".
const sameWord = (asked: string, word: string): boolean =>
  word === asked || word === `${asked}s` || asked === `${word}s`;

/** Whether `words` holds every word of `term`, in order and side by side. */
const holds = (words: readonly string[], term: readonly string[]): boolean =>
  words.some((_, start) => term.every((part, i) => sameWord(part, words[start + i] ?? '')));

/**
 * How well an item matches. Each term scores on its own, a synonym or a word in the name most, and the item matches
 * when at least half the terms hit, so one word the catalog does not use cannot hide everything. Words match whole:
 * a name by its parts between dashes, a title or description by its words.
 */
export function relevance(entry: CatalogEntry, query: readonly Term[]): number {
  if (query.length === 0) return 1;
  const slug = query.map((term) => term.text.replaceAll(' ', '-')).join('-');
  const name = entry.name.split('-');
  const title = wordsOf(entry.title ?? '');
  const rest = wordsOf([entry.description ?? '', ...(entry.categories ?? [])].join(' '));
  // A word people use for the part, asked alone, counts as its name: "tag" finds chip-input before icon-tag. A name
  // that starts with what was typed, such as "butt", is a name half typed and scores too.
  const named = query.length === 1 && query[0]?.names.includes(entry.name) === true;
  let score =
    entry.name === slug || entry.name === `icon-${slug}` || named ? 100 : entry.name.startsWith(slug) ? 10 : 0;
  let hits = 0;
  for (const term of query) {
    const words = term.text.split(' ');
    const points = term.names.includes(entry.name)
      ? 6
      : holds(name, words) || entry.name.startsWith(words.join('-'))
        ? 4
        : holds(title, words)
          ? 2
          : holds(rest, words)
            ? 1
            : 0;
    if (points > 0) hits++;
    score += points;
  }
  return hits >= Math.ceil(query.length / 2) ? score : 0;
}

/**
 * The items that match, best first. At an equal score a part, guide or library comes before an icon, and items a
 * synonym names come in the order it names them, so "loading" gives the spinner first.
 */
export function rank<T extends CatalogEntry>(
  entries: readonly T[],
  query: readonly Term[],
): { entry: T; score: number }[] {
  const icon = (entry: CatalogEntry): number => (entry.type === 'icons' ? 1 : 0);
  const listed = (entry: CatalogEntry): number => {
    const at = query.map((term) => term.names.indexOf(entry.name)).filter((index) => index !== -1);
    return at.length > 0 ? Math.min(...at) : Number.POSITIVE_INFINITY;
  };
  return entries
    .map((entry, order) => ({ entry, order, score: relevance(entry, query), listed: listed(entry) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || icon(a.entry) - icon(b.entry) || a.listed - b.listed || a.order - b.order)
    .map(({ entry, score }) => ({ entry, score }));
}

/** The edit distance between two names: letters added, dropped, changed or swapped. */
function distance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) (rows[0] as number[])[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const row = rows[i] as number[];
    const above = rows[i - 1] as number[];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min((above[j] as number) + 1, (row[j - 1] as number) + 1, (above[j - 1] as number) + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j] as number, ((rows[i - 2] as number[])[j - 2] as number) + 1);
      }
    }
  }
  return (rows[a.length] as number[])[b.length] as number;
}

/**
 * The names someone typing `name` most likely meant, best first: what a synonym names, then names a typo or two
 * away, then names that hold it. Aliases point at their item.
 */
export function suggestions(
  name: string,
  names: readonly string[],
  aliases: Readonly<Record<string, string>> = {},
  limit = 3,
): string[] {
  const known = new Set(names);
  const out = new Set<string>();
  const most = Math.max(1, Math.floor(name.length / 3));
  for (const term of terms(name.replaceAll('-', ' '))) {
    for (const each of term.names) if (known.has(each)) out.add(each);
  }
  // A synonym misspelled, such as "dropdwn", still names its items.
  for (const [word, meant] of Object.entries(SYNONYMS)) {
    if (distance(name.replaceAll('-', ' '), word) > most) continue;
    for (const each of meant) if (known.has(each)) out.add(each);
  }
  const candidates: [string, string][] = [
    ...names.map((each): [string, string] => [each, each]),
    ...Object.entries(aliases).filter(([, target]) => known.has(target)),
  ];
  const near = candidates
    .map(([spelled, target]) => ({
      target,
      d: distance(name, spelled),
      // Whole parts only: "tag" is held by icon-tag, never by icon-instagram.
      within: name.length >= 3 && holds(spelled.split('-'), name.split('-')),
    }))
    .filter(({ d, within }) => d <= most || within)
    .sort((a, b) => a.d - b.d || a.target.localeCompare(b.target));
  for (const { target } of near) out.add(target);
  return [...out].slice(0, limit);
}
