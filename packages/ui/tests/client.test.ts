import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// React Server Components, as in the Next.js App Router, run a file on the server unless its first line says
// 'use client'. A component that keeps state or hands the page a handler has to say it; one that only draws markup
// must not, so it sends no script, and nothing it imports may hold a hook, or the server build stops.
const src = new URL('../src/', import.meta.url);
const read = (path: string): string => readFileSync(new URL(path, src), 'utf8');
const DIRECTIVE = "'use client';";
const HOOK = /\buse[A-Z]\w*\s*[<(]/;
const HANDLER = /\bon[A-Z]\w*=\{/;
// Imports and re-exports that stay in the built file: type-only ones are erased.
const IMPORT = /^(?:import|export)(?!\s+type\b)[^'";]*?from\s*'(\.{1,2}\/[^']+)'/gm;

const files = ['components', 'icons'].flatMap((dir) =>
  readdirSync(new URL(`${dir}/`, src))
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => `${dir}/${file}`),
);

/** Every file in the kit that runs on the server with this one: what it imports, up to the client components. */
function reached(path: string, seen = new Set<string>()): Set<string> {
  for (const [, specifier = ''] of read(path).matchAll(IMPORT)) {
    const target = new URL(specifier, new URL(path, src)).pathname.slice(src.pathname.length);
    if (seen.has(target) || !existsSync(new URL(target, src)) || read(target).startsWith(DIRECTIVE)) continue;
    seen.add(target);
    reached(target, seen);
  }
  return seen;
}

test('a component says use client first exactly when it keeps state or handles events', () => {
  const wrong = files.filter((path) => {
    const text = read(path);
    return text.startsWith(`${DIRECTIVE}\n`) !== (HOOK.test(text) || HANDLER.test(text));
  });
  assert.deepEqual(wrong, []);
});

test('a server component reaches no file that holds a hook', () => {
  const server = files.filter((path) => !read(path).startsWith(DIRECTIVE));
  assert.ok(server.length > 0);
  const leaks = server.flatMap((path) =>
    [...reached(path)].filter((dep) => HOOK.test(read(dep))).map((dep) => `${path} -> ${dep}`),
  );
  assert.deepEqual(leaks, []);
});
