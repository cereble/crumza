import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// The kit's files are copied into projects and linted there. A Next.js project turns on two rules that no plugin
// checks here, so these tests hold the code to them.
const files = readdirSync(new URL('../src/', import.meta.url), { recursive: true, encoding: 'utf8' }).filter((file) =>
  /\.tsx?$/.test(file),
);
const text = (file: string): string => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');

test('no interface is empty: props that add nothing are a type alias', () => {
  assert.ok(files.length > 500, `only ${files.length} files read`);
  // @typescript-eslint/no-empty-object-type
  const empty = files.filter((file) =>
    /interface\s+\w+(?:<[^>{]*>)?(?:\s+extends\s+[^{]+)?\s*\{\s*\}/.test(text(file)),
  );
  assert.deepEqual(empty, []);
});

test('no component writes an img tag, which Next.js asks to be its own Image', () => {
  const components = files.filter((file) => file.endsWith('.tsx'));
  assert.ok(components.length > 500, `only ${components.length} components read`);
  // @next/next/no-img-element reads JSX only.
  assert.deepEqual(
    components.filter((file) => /<img\b/.test(text(file))),
    [],
  );
});
