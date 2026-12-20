// Finding items from the words people use: MCP search ranks with it, and an unknown name gets its suggestions here.
import type { CatalogEntry } from './schema.ts';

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
  tags: ['chip-input'],
  'dark mode': ['theme-toggle'],
  loader: ['spinner'],
  datagrid: ['table', 'spreadsheet'],
};

const PHRASES = Object.keys(SYNONYMS)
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

/**
 * How well an item matches. Each term scores on its own, a synonym or a word in the name most, and the item matches
 * when at least half the terms hit, so one word the catalog does not use cannot hide everything.
 */
export function relevance(entry: CatalogEntry, query: readonly Term[]): number {
  if (query.length === 0) return 1;
  const slug = query.map((term) => term.text.replaceAll(' ', '-')).join('-');
  const title = (entry.title ?? '').toLowerCase();
  const rest = [entry.description ?? '', ...(entry.categories ?? [])].join(' ').toLowerCase();
  let score = entry.name === slug || entry.name === `icon-${slug}` ? 100 : entry.name.startsWith(slug) ? 10 : 0;
  let hits = 0;
  for (const term of query) {
    const points = term.names.includes(entry.name)
      ? 6
      : entry.name.includes(term.text)
        ? 4
        : title.includes(term.text)
          ? 2
          : rest.includes(term.text)
            ? 1
            : 0;
    if (points > 0) hits++;
    score += points;
  }
  return hits >= Math.ceil(query.length / 2) ? score : 0;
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
      holds: name.length >= 3 && spelled.includes(name),
    }))
    .filter(({ d, holds }) => d <= most || holds)
    .sort((a, b) => a.d - b.d || a.target.localeCompare(b.target));
  for (const { target } of near) out.add(target);
  return [...out].slice(0, limit);
}
