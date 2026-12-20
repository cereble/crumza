import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

interface ManifestFile {
  readonly path: string;
  readonly framework?: 'html' | 'react';
}
interface ManifestItem {
  readonly name: string;
  readonly type: string;
  readonly files?: readonly (string | ManifestFile)[];
}

const src = new URL('../src/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../registry.json', import.meta.url), 'utf8')) as {
  items: ManifestItem[];
};
const filesOf = (item: ManifestItem): ManifestFile[] =>
  (item.files ?? []).map((file) => (typeof file === 'string' ? { path: file } : file));

// The menubar's behaviour reads the menu's rows from menu.ts, which React projects must not get beside menu.tsx (an
// import of components/menu would find the .ts first). It reaches React once those helpers live in a shared file.
const HTML_ONLY: Record<string, string> = { menubar: 'imports menu.ts, which only plain HTML projects get' };

test('every component reaches React: through its own .tsx, or its behaviour shipped to both kinds of project', () => {
  const stranded = manifest.items
    .filter((item) => item.type === 'component' && !(item.name in HTML_ONLY))
    .filter((item) => {
      const files = filesOf(item);
      if (files.some((file) => file.path.endsWith('.tsx'))) return false;
      const behaviours = files.filter((file) => file.path.endsWith('.ts'));
      return behaviours.length > 0 && behaviours.some((file) => file.framework !== undefined);
    })
    .map((item) => item.name);
  assert.deepEqual(stranded, []);
});

test('every script and stylesheet in lib and components belongs to exactly one item', () => {
  const owners = new Map<string, string[]>();
  for (const item of manifest.items) {
    for (const file of filesOf(item)) owners.set(file.path, [...(owners.get(file.path) ?? []), item.name]);
  }
  const files = ['lib', 'components'].flatMap((dir) =>
    readdirSync(new URL(`${dir}/`, src), { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(ts|tsx|css)$/.test(file))
      .map((file) => `${dir}/${file}`),
  );
  assert.deepEqual(
    files.filter((file) => owners.get(file)?.length !== 1),
    [],
  );
});
