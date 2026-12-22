import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { test } from 'node:test';
import { affected, CHECKS, type Check } from './affected.ts';

const root = new URL('../../', import.meta.url).pathname;

test('a change to the website runs the website’s own suite', () => {
  assert.deepEqual(affected(['apps/site/src/pages/home.css', 'apps/site/tests/icons.spec.ts']), ['site']);
});

test('what everything rests on, and what no rule knows, runs every check', () => {
  for (const file of [
    'packages/ui/src/components/button.css',
    'packages/crumza/src/bin.ts',
    'package.json',
    'pnpm-lock.yaml',
    '.github/workflows/ci.yml',
    'apps/new/index.ts',
  ]) {
    assert.deepEqual(affected(['README.md', file]), CHECKS, file);
  }
});

test('words for people run no slow check', () => {
  assert.deepEqual(affected(['README.md', '.github/ISSUE_TEMPLATE/bug.yml']), []);
});

/** Every file under a folder, but for what is installed or built. */
const filesIn = (folder: string): string[] =>
  readdirSync(join(root, folder)).flatMap((name) => {
    const path = `${folder}/${name}`;
    if (/^(node_modules|dist|crumza|test-results)$/.test(name) && folder !== 'packages') return [];
    return statSync(join(root, path)).isDirectory() ? filesIn(path) : /\.tsx?$/.test(name) ? [path] : [];
  });

/** Every file of ours that some files are built from, followed from import to import. */
function reached(from: readonly string[]): Set<string> {
  const seen = new Set<string>();
  const next = [...from];
  for (let file = next.pop(); file; file = next.pop()) {
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, path = ''] of readFileSync(join(root, file), 'utf8').matchAll(
      /(?:from|import)\s*\(?\s*'(\.[^']+)'/g,
    )) {
      const target = relative(root, join(root, dirname(file), path));
      const found = [target, `${target}.ts`, `${target}.tsx`, `${target}/index.ts`].find(
        (each) => existsSync(join(root, each)) && statSync(join(root, each)).isFile(),
      );
      if (found) next.push(found);
    }
  }
  return seen;
}

// A new link between two apps has to be written into the rules, or a change behind it would skip the suite it can break.
for (const [folder, check] of [
  ['packages/crumza', 'cli'],
  ['apps/docs', 'docs'],
  ['apps/docs', 'floor'],
  ['apps/react', 'react'],
  ['apps/floor', 'floor'],
  ['apps/site', 'site'],
] as const satisfies readonly (readonly [string, Check])[]) {
  test(`every file that ${folder} is built from runs its ${check} checks`, () => {
    const missed = [...reached(filesIn(folder))].filter((file) => !affected([file]).includes(check));
    assert.deepEqual(missed, []);
  });
}
