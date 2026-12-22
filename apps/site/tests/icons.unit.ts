import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ICONS } from '../src/docs/icons/index.ts';

// Every icon the docs list is one item of the kit: a name of its own, its own three files, and the same words.
const kit = new URL('../../../packages/ui/', import.meta.url);

interface Item {
  readonly name: string;
  readonly description: string;
}

test('every icon has a slug of its own, its three kit files and a registry item with its summary', () => {
  assert.ok(ICONS.length > 0, 'no icons listed');
  const slugs = ICONS.map((doc) => doc.slug);
  assert.equal(new Set(slugs).size, slugs.length, 'two icons share a slug');
  const { items } = JSON.parse(readFileSync(new URL('registry.json', kit), 'utf8')) as { items: readonly Item[] };
  const described = new Map(items.map((item) => [item.name, item.description]));
  const wrong: string[] = [];
  for (const doc of ICONS) {
    for (const ext of ['css', 'tsx', 'ts']) {
      if (!existsSync(new URL(`src/icons/${doc.slug}.${ext}`, kit))) wrong.push(`${doc.slug}.${ext} is missing`);
    }
    // A name and one more word leave an icon that people look for by another word unfound.
    if (new Set(doc.tags).size < 3) wrong.push(`${doc.slug} has fewer than three search words`);
    const description = described.get(`icon-${doc.slug}`);
    if (description === undefined) wrong.push(`icon-${doc.slug} is not in the registry`);
    else if (description !== doc.summary) wrong.push(`icon-${doc.slug} describes itself otherwise`);
  }
  assert.deepEqual(wrong, []);
  // And the registry has no icon the docs leave out; `icon` itself is what every icon shares.
  const listed = new Set(slugs.map((slug) => `icon-${slug}`));
  assert.deepEqual(
    items.filter((item) => item.name.startsWith('icon-') && !listed.has(item.name)).map((item) => item.name),
    [],
  );
});
