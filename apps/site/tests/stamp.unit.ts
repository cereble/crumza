import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { type BuildStamp, countPages, refusal, registryDigest } from '../scripts/stamp.ts';

// A deploy ships only a whole build of the committed tree, made from the registry npm serves.
const built: BuildStamp = { commit: 'abc123', dirty: false, registry: 'r1', pages: 600 };
const now = { commit: 'abc123', dirty: false, registry: 'r1', pages: 600 };

test('a build of this clean tree and this registry, whole, may deploy', () => {
  assert.equal(refusal(built, now), null);
});

test('a deploy refuses a missing, partial, stale or dirty build', () => {
  const reasons = [
    refusal(null, now),
    refusal(built, { ...now, dirty: true }),
    refusal({ ...built, dirty: true }, now),
    refusal(built, { ...now, commit: 'def456' }),
    refusal({ ...built, commit: null }, { ...now, commit: null }),
    refusal(built, { ...now, registry: 'r2' }),
    refusal(built, { ...now, pages: 6 }),
  ];
  for (const reason of reasons) assert.equal(typeof reason, 'string');
  assert.equal(new Set(reasons).size, reasons.length, 'each refusal says what is wrong');
});

test('the registry digest follows every file, its name and its bytes', () => {
  const dir = mkdtempSync(join(tmpdir(), 'crumza-stamp-'));
  try {
    mkdirSync(join(dir, 'items'));
    writeFileSync(join(dir, 'index.json'), '{}');
    writeFileSync(join(dir, 'items/button.json'), '{"a":1}');
    const first = registryDigest(dir);
    assert.equal(registryDigest(dir), first);
    writeFileSync(join(dir, 'items/button.json'), '{"a":2}');
    const changed = registryDigest(dir);
    assert.notEqual(changed, first);
    writeFileSync(join(dir, 'items/badge.json'), '');
    assert.notEqual(registryDigest(dir), changed);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a page is any HTML file in the build, however deep', () => {
  const dir = mkdtempSync(join(tmpdir(), 'crumza-pages-'));
  try {
    mkdirSync(join(dir, 'docs/button'), { recursive: true });
    writeFileSync(join(dir, 'index.html'), '');
    writeFileSync(join(dir, 'docs/button/index.html'), '');
    writeFileSync(join(dir, 'docs/button/index.md'), '');
    writeFileSync(join(dir, 'site.css'), '');
    assert.equal(countPages(dir), 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
