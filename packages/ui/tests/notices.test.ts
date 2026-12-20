import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// A drawing that started in another project keeps that project's notice in every file that carries it, so the notice
// goes wherever the crumza command copies the file; THIRD_PARTY_NOTICES.md lists each one with the whole licence.
const root = new URL('../../../', import.meta.url);
const icons = new URL('../src/icons/', import.meta.url);
const notices = readFileSync(new URL('THIRD_PARTY_NOTICES.md', root), 'utf8');
const oneLine = (text: string): string =>
  text
    .replace(/^\s*(\/?\*+\/?|\/\/)\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim();

// The licence texts in the notices file, and the files each section names.
const sections = notices
  .split(/^## /m)
  .slice(1)
  .map((section) => ({
    name: section.slice(0, section.indexOf('\n')).trim(),
    files: [...section.matchAll(/`(icons\/[\w-]+\.tsx?)`/g)].map((match) => match[1] ?? ''),
    licence: oneLine(/```text\n([\s\S]*?)```/.exec(section)?.[1] ?? ''),
  }));

test('the notices file names its files and holds a licence for each', () => {
  assert.ok(sections.length > 0);
  for (const { name, files, licence } of sections) {
    assert.ok(files.length > 0, `${name} names the files it covers`);
    assert.match(licence, /Copyright \(c\)/, `${name} holds its copyright line`);
    assert.match(licence, /Permission to use, copy, modify/, `${name} holds its permission notice`);
  }
});

test('every file a notice covers carries the whole licence, word for word', () => {
  for (const { name, files, licence } of sections) {
    for (const file of files) {
      const source = oneLine(readFileSync(new URL(file.replace('icons/', ''), icons), 'utf8'));
      assert.ok(source.includes(licence), `${file} carries the ${name} licence`);
    }
  }
});

const MARKS =
  /Permission (to use|is hereby granted)|\badapted from\b|\b(ISC|MIT|BSD|Apache) License\b|Copyright \(c\)/i;

test('no other icon carries a licence of its own, so none is left out of the notices file', () => {
  const covered = new Set(sections.flatMap(({ files }) => files));
  const stray = readdirSync(icons)
    .filter((file) => /\.(ts|tsx|css)$/.test(file))
    // The words a licence or a credit is written in; an icon named copyright or license draws one and holds none.
    .filter((file) => MARKS.test(readFileSync(new URL(file, icons), 'utf8')))
    .map((file) => `icons/${file}`)
    .filter((file) => !covered.has(file));
  assert.deepEqual(stray, []);
});
