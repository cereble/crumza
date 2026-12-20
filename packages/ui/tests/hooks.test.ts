import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';

// `pnpm lint:react` runs the React hooks rules a Next.js app turns on over the kit's React code, and skips the
// components on the hooks pending list. This keeps that list honest: each one there must still fail, so a component
// that has been fixed comes off the list and is linted from then on.
const root = fileURLToPath(new URL('../', import.meta.url));
const pending = JSON.parse(readFileSync(new URL('./pending.json', import.meta.url), 'utf8')) as { hooks: string[] };

test('the hooks pending list names only components that still fail the React hooks rules', async () => {
  const eslint = new ESLint({ cwd: root, ignore: false });
  const results = await eslint.lintFiles(pending.hooks.map((name) => `src/components/${name}.tsx`));
  const clean = results
    .filter((result) => result.errorCount + result.warningCount === 0)
    .map((result) => result.filePath.replace(/^.*\/components\/(.*)\.tsx$/, '$1'));
  assert.deepEqual(clean, [], 'These pass now: take them off the hooks list in tests/pending.json.');
});
