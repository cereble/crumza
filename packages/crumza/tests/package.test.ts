import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// What npm publishes carries the repository's licence and its third-party notices, byte for byte: the package keeps
// its own copies, since npm packs only what is inside the package's folder.
const root = new URL('../../../', import.meta.url);
const here = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('package.json', here), 'utf8')) as { files: string[] };

for (const file of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
  test(`the package's ${file} is the repository's`, () => {
    assert.equal(readFileSync(new URL(file, here), 'utf8'), readFileSync(new URL(file, root), 'utf8'));
  });
}

test('the notices are among the files npm packs', () => {
  // npm always packs LICENSE and README; anything else must be listed.
  assert.ok(manifest.files.includes('THIRD_PARTY_NOTICES.md'));
});
