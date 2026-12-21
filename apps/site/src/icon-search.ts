/**
 * The icon search, one vocabulary for the gallery's first paint, the gallery itself and the icon docs: what a query
 * means, which icons it finds, and how many in each category. Pure, so each of them counts the same way.
 */

/** A text's words, lower case, split at anything that is not a letter or a digit. */
export function searchTerms(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** Match word starts so that "lock" doesn't match "clock" or "blocks". */
export function matchesIcon(keywords: string, words: readonly string[]): boolean {
  return words.every((word) => ` ${keywords}`.includes(` ${word}`));
}

/** What a typed query looks for: its words, without the `icon-` an item's name starts with. */
export const queryWords = (text: string): string[] => searchTerms(text.trim().replace(/^icon-/i, ''));

/** An icon as the search knows it: the words it is found by and its category. */
export interface Searchable {
  readonly keywords: string;
  readonly group: string;
}

/** Whether an icon is in the set: the words find it, and it is in the chosen category or the category is all. */
export const inSet = (icon: Searchable, words: readonly string[], category: string): boolean =>
  (category === 'all' || icon.group === category) && matchesIcon(icon.keywords, words);

/** How many icons the words find, in all and in each category, whichever category is chosen. */
export function tally(icons: Iterable<Searchable>, words: readonly string[]): Map<string, number> {
  const found = new Map<string, number>([['all', 0]]);
  for (const icon of icons) {
    if (!matchesIcon(icon.keywords, words)) continue;
    found.set('all', (found.get('all') ?? 0) + 1);
    found.set(icon.group, (found.get(icon.group) ?? 0) + 1);
  }
  return found;
}

/**
 * Where a found icon ranks by its names, each as its words: 0 for an exact name, 1 for a name the query starts, 2
 * for a name that holds every word of the query, and 3 for an icon only its tags found.
 */
export function nameRank(names: readonly string[], words: readonly string[]): number {
  const key = words.join(' ');
  if (names.includes(key)) return 0;
  if (names.some((name) => name.startsWith(key))) return 1;
  return names.some((name) => matchesIcon(name, words)) ? 2 : 3;
}
