import assert from 'node:assert/strict';
import { test } from 'node:test';
import { desktopParts } from '../src/desktop-parts.ts';
import { catalog } from '../src/docs/catalog.ts';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { LINKS } from '../src/docs/layout.ts';
import { docsPages } from '../src/docs/pages.ts';

// A desktop part is a component like any other: it has its own docs page and is listed once, wherever components are
// listed. The playground's list only says where each one is shown at work.
const slugs = new Set(COMPONENTS.map((doc) => doc.slug));

test('every desktop part in the playground has a component page', () => {
  assert.ok(desktopParts.length >= 10);
  assert.deepEqual(
    desktopParts.map((part) => part.slug).filter((slug) => !slugs.has(slug)),
    [],
  );
});

test('the catalog holds one tile for each component, and marks the desktop parts', () => {
  const html = catalog();
  const tiles = [...html.matchAll(/<a class="catalog-tile"[^>]*data-item="([\w-]+)"/g)].map((match) => match[1] ?? '');
  assert.deepEqual([...tiles].sort(), [...slugs].sort());
  const marked = [...html.matchAll(/<a class="catalog-tile"[^>]* data-desktop [^>]*data-item="([\w-]+)"/g)].map(
    (match) => match[1] ?? '',
  );
  assert.deepEqual(marked.sort(), desktopParts.map((part) => part.slug).sort());
  // Each tile leads to the component's own page, never to the playground.
  assert.equal(/<a class="catalog-tile"[^>]*href="\/showcase\//.test(html), false);
});

test('the catalog counts add up to the components there are', () => {
  const [, both = '', desktop = ''] =
    /(\d+) components for React and HTML, plus (\d+) desktop parts/.exec(catalog()) ?? [];
  assert.equal(Number(desktop), desktopParts.length);
  assert.equal(Number(both) + Number(desktop), COMPONENTS.length);
});

test('the search finds each page once', () => {
  const seen = new Map<string, number>();
  for (const link of LINKS) seen.set(link.href, (seen.get(link.href) ?? 0) + 1);
  // "All icons" opens both the docs' nav and the icons' own; nothing else is listed twice.
  const twice = [...seen].filter(([, count]) => count > 1).map(([href]) => href);
  assert.deepEqual(twice, ['/docs/icons/']);
  const titles = LINKS.filter((link) => link.href.startsWith('/docs/components/')).map((link) => link.title);
  assert.equal(new Set(titles).size, titles.length, 'a component is named twice in the search');
});

test("a desktop part's page says how React uses it and where it is shown at work", () => {
  const pages = new Map(docsPages().map((page) => [page.path, page.body]));
  for (const part of desktopParts) {
    const body = pages.get(`/docs/components/${part.slug}/`) ?? '';
    assert.ok(body.includes('<code>useBehavior</code>'), `${part.slug} names useBehavior`);
    assert.ok(body.includes(`href="${part.href}"`), `${part.slug} links to the playground`);
  }
});
