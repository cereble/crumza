/*
 * How the command palette searches, shared by its plain HTML behaviour and its React component so both find the same
 * items. Pure, so its tests run without a browser.
 */

/** The words of a search in lower case, or none while nothing is typed. */
export const searchWords = (query: string): string[] => query.toLowerCase().split(/\s+/).filter(Boolean);

/** Whether an item's text, its label and keywords together, holds every word of a search, in any order. */
export function holdsWords(text: string, words: readonly string[]): boolean {
  const all = text.toLowerCase();
  return words.every((word) => all.includes(word));
}
