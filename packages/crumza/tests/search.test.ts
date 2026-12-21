import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import type { CatalogEntry } from '../src/schema.ts';
import { gap, rank, SYNONYMS, terms } from '../src/search.ts';
import { bench } from './helpers.ts';

// Every item Crumza ships, as its manifest lists it: the words search ranks are the real ones.
const manifest = JSON.parse(readFileSync(new URL('../../ui/registry.json', import.meta.url), 'utf8')) as {
  items: { name: string; type: string; title?: string; description?: string }[];
};
const CATALOG: CatalogEntry[] = manifest.items.map(({ name, type, title, description }) => ({
  name,
  type: type as CatalogEntry['type'],
  ...(title === undefined ? {} : { title }),
  ...(description === undefined ? {} : { description }),
  frameworks: ['react', 'html'],
}));

const found = (query: string): string[] => rank(CATALOG, terms(query)).map(({ entry }) => entry.name);

describe('search finds what people ask for', () => {
  test('every synonym names items that exist', () => {
    const names = new Set(CATALOG.map((entry) => entry.name));
    for (const [word, meant] of Object.entries(SYNONYMS)) {
      for (const name of meant) assert.ok(names.has(name), `${word} names ${name}`);
    }
  });

  test('the words people use reach the parts', () => {
    assert.deepEqual(found('loading').slice(0, 3).sort(), ['progress', 'skeleton', 'spinner']);
    for (const query of ['data grid', 'grid']) {
      assert.deepEqual(found(query).slice(0, 2).sort(), ['spreadsheet', 'table'], query);
    }
    for (const query of ['keyboard shortcut', 'shortcut', 'hotkey']) {
      assert.deepEqual(found(query).slice(0, 2).sort(), ['command', 'kbd'], query);
    }
    for (const query of ['tag', 'tag input']) assert.equal(found(query)[0], 'chip-input', query);
  });

  test('a word matches whole words: tag is not in instagram, octagon or pentagon', () => {
    const tag = found('tag');
    assert.ok(tag.includes('icon-tag'));
    for (const name of ['icon-instagram', 'icon-octagon', 'icon-pentagon', 'icon-alert-octagon']) {
      assert.ok(!tag.includes(name), name);
    }
  });

  test('at an equal score a component ranks above an icon', () => {
    const tied: CatalogEntry[] = [
      { name: 'icon-circle', type: 'icons', description: 'A ring.', frameworks: ['react'] },
      { name: 'halo', type: 'component', description: 'A ring.', frameworks: ['react'] },
    ];
    assert.deepEqual(
      rank(tied, terms('ring')).map(({ entry }) => entry.name),
      ['halo', 'icon-circle'],
    );
  });

  test('a known gap answers plainly; other words have no gap', () => {
    for (const query of ['date', 'date picker', 'datepicker', 'calendar']) {
      assert.match(gap(terms(query)) ?? '', /no date picker/, query);
    }
    for (const query of ['loading', 'table', 'update']) assert.equal(gap(terms(query)), undefined, query);
  });
});

describe('the gap reaches agents', () => {
  const { project, crumza } = bench();

  test('view of a missing date picker says the kit has none', async () => {
    for (const name of ['datepicker', 'date-picker', 'calendar']) {
      const { code, text } = await crumza('view', name, '--json', '--cwd', project('gap-view', {}));
      assert.equal(code, 3, text);
      assert.match((JSON.parse(text) as { hint: string }).hint, /no date picker/, name);
    }
  });
});
