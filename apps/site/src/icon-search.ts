/** Shared by the pre-paint filter, keyboard navigation, docs and the gallery. */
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
