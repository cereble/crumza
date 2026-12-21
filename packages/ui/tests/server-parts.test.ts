import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// A static card and a standalone avatar only draw markup, so in the Next.js App Router they render on the server and
// send no script. What moves stays in small client parts of their own: the card's pointer light and the avatar group.
const read = (file: string): string => readFileSync(new URL(`../src/components/${file}`, import.meta.url), 'utf8');

test('the static display parts are server components, and their moving parts are client parts of their own', () => {
  const server = [
    'card.tsx',
    'avatar.tsx',
    'badge.tsx',
    'empty.tsx',
    'link.tsx',
    'progress.tsx',
    'skeleton.tsx',
    'spinner.tsx',
  ];
  assert.deepEqual(
    server.filter((file) => read(file).startsWith("'use client';")),
    [],
  );
  assert.deepEqual(
    ['card-light.tsx', 'avatar-group.tsx'].filter((file) => !read(file).startsWith("'use client';")),
    [],
  );
});
