import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brandSheet, brandStyle } from '../src/lib/brand/index.ts';

// Every file of a kind under src, as one text. The generated brand sheet is left out; brandSheet() stands in for it.
const read = (ext: string): string =>
  readdirSync(new URL('../src/', import.meta.url), { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(ext) && !file.endsWith('brand.css'))
    .map((file) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'))
    .join('\n');

const css = read('.css');
const scripts = read('.ts');
const brand = Object.keys(brandStyle({ primary: '#66736c', fonts: { sans: 'A', display: 'B', mono: 'C' } }));

const all = (text: string, pattern: RegExp): Set<string> => new Set([...text.matchAll(pattern)].map((m) => m[1] ?? ''));
const declared = all(`${css}\n${brandSheet()}`, /(--[\w-]+)\s*:/g);
const registered = all(css, /@property\s+(--[\w-]+)/g);
// A behaviour sets one with setProperty('--x', …) or, through its tracker, with t.style(element, '--x', …).
const setByScript = new Set([
  ...all(scripts, /setProperty\(\s*['"`](--[\w-]+)/g),
  ...all(scripts, /\.style\(\s*[^;]*?,\s*['"`](--[\w-]+)/g),
]);
// Reads with no fallback must resolve to something: a declaration, the brand, or a value a behaviour sets.
const bare = all(css, /var\(\s*(--[\w-]+)\s*\)/g);

test('every custom property the styles read without a fallback is provided', () => {
  const known = new Set([...declared, ...registered, ...setByScript, ...brand]);
  assert.deepEqual([...bare].filter((name) => !known.has(name)).sort(), []);
});

test('every custom property a behaviour sets is read by the styles', () => {
  const used = all(css, /var\(\s*(--[\w-]+)/g);
  assert.deepEqual([...setByScript].filter((name) => !used.has(name)).sort(), []);
});

test('every custom property carries the kit prefix, so none can meet a page property of the same name', () => {
  // Public names start --cz-. A name that starts --_ is a rule's own working value, declared where it is read.
  // --app-region is the one name a desktop shell reads, beside -webkit-app-region: titlebar.css says why.
  const foreign = new Set(['--app-region']);
  const read = all(css, /var\(\s*(--[\w-]+)/g);
  const stray = [...declared, ...registered, ...setByScript, ...read].filter(
    (name) => !name.startsWith('--cz-') && !name.startsWith('--_') && !foreign.has(name),
  );
  assert.deepEqual([...new Set(stray)].sort(), []);
});

test("the brand's fonts land on properties the styles read", () => {
  for (const name of ['--cz-font', '--cz-font-display', '--cz-mono']) {
    assert.ok(brand.includes(name), `the brand writes ${name}`);
    assert.ok(new RegExp(`var\\(${name}[,)]`).test(css), `the styles read ${name}`);
  }
});
