import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { iconPages } from '../src/docs/icons/pages.ts';
import { BRAND_GROUP, BRAND_NOTE, isBrand } from '../src/docs/icons/shared.ts';
import { iconHref } from '../src/docs/layout.ts';
import { inline, itemDocs } from '../src/docs/markdown.ts';

// An icon that draws another company's mark says whose it is, wherever its docs are read: on its page, in the page's
// Markdown copy, and in what `crumza view` and the MCP server hand a coding agent.
const brands = ICONS.filter(isBrand);

test('the brand icons are found by their group and by their tag alike', () => {
  assert.ok(brands.length >= 10, `only ${brands.length} brand icons found`);
  const grouped = ICONS.filter((doc) => doc.group === BRAND_GROUP).map((doc) => doc.slug);
  const tagged = ICONS.filter((doc) => doc.tags.includes('brand')).map((doc) => doc.slug);
  // A new logo filed under another group, or left untagged, would miss its note in one place or the other.
  assert.deepEqual(grouped.sort(), tagged.sort());
});

test('every brand icon carries the note on its page, in its Markdown copy and in its item docs', () => {
  const pages = new Map(iconPages().map((page) => [page.path, page]));
  const docs = itemDocs(COMPONENTS, ICONS);
  const missing: string[] = [];
  for (const doc of brands) {
    const page = pages.get(iconHref(doc.slug));
    if (!page?.body.includes(BRAND_NOTE)) missing.push(`${doc.slug}: page`);
    if (!page?.markdown?.includes(inline(BRAND_NOTE))) missing.push(`${doc.slug}: page Markdown`);
    if (!docs.get(`icon-${doc.slug}`)?.includes(inline(BRAND_NOTE))) missing.push(`${doc.slug}: item docs`);
  }
  assert.deepEqual(missing, []);
});

test('no other icon carries it', () => {
  const docs = itemDocs(COMPONENTS, ICONS);
  const others = ICONS.filter((doc) => !isBrand(doc));
  assert.ok(others.length > 400);
  assert.deepEqual(
    others.filter((doc) => docs.get(`icon-${doc.slug}`)?.includes(inline(BRAND_NOTE))).map((doc) => doc.slug),
    [],
  );
});
