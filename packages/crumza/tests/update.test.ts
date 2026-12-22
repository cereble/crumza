import assert from 'node:assert/strict';
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { stripVTControlCharacters } from 'node:util';
import { main } from '../src/cli.ts';
import { bench } from './helpers.ts';

// A project keeps Crumza's files as its own source, so a newer Crumza meets three kinds of file: one nobody touched
// since Crumza wrote it, one a person changed, and one that is not there yet. Only the first may be replaced unasked.
const { project, registry } = bench();
const LATER = '/* later */\n';

/** The fixture registry as a later Crumza would ship it, with these files saying something new. */
function later(name: string, changed: readonly string[]): string {
  const dir = join(project(name, {}), 'registry');
  cpSync(registry, dir, { recursive: true });
  for (const file of readdirSync(join(dir, 'items'))) {
    const path = join(dir, 'items', file);
    const item = JSON.parse(readFileSync(path, 'utf8')) as {
      files: { path: string; content: string; js?: string }[];
    };
    for (const each of item.files.filter((one) => changed.includes(one.path))) {
      each.content += LATER;
      if (each.js !== undefined) each.js += LATER;
    }
    writeFileSync(path, JSON.stringify(item));
  }
  return dir;
}

async function run(from: string, cwd: string, ...args: string[]): Promise<{ code: number; text: string }> {
  const lines: string[] = [];
  const io = { log: (line = '') => lines.push(line), warn: (line: string) => lines.push(line) };
  const code = await main([...args, '--cwd', cwd], io, undefined, { registry: from });
  return { code, text: stripVTControlCharacters(lines.join('\n')) };
}

/** A React project with button in it, from the registry as it was first. */
async function withButton(name: string): Promise<{ dir: string; at: (path: string) => string }> {
  const dir = project(name, {
    'package.json': JSON.stringify({ dependencies: { react: '^19.2.0' } }),
    'tsconfig.json': '{}',
  });
  assert.equal((await run(registry, dir, 'init', '--yes')).code, 0);
  assert.equal((await run(registry, dir, 'add', 'button')).code, 0);
  return { dir, at: (path) => join(dir, 'crumza', path) };
}

const read = (path: string): string => readFileSync(path, 'utf8');

describe('a project meets a later Crumza', () => {
  test('adding one part brings every file nobody changed up to date with it, so the shared code fits them all', async () => {
    const { dir, at } = await withButton('update-add');
    const next = later('later-add', ['core/tokens.css', 'components/button.tsx']);
    const { code, text } = await run(next, dir, 'add', 'dialog');
    assert.equal(code, 0, text);
    assert.doesNotMatch(text, /Kept your changes/);
    assert.match(text, /Updated 2 files.*core, button/s);
    assert.ok(read(at('core/tokens.css')).endsWith(LATER));
    assert.ok(read(at('components/button.tsx')).endsWith(LATER), 'a part already there is kept in step');
    assert.ok(existsSync(at('components/dialog.tsx')));
  });

  test('update keeps what a person changed, says so only where Crumza changed it too, and updates the rest', async () => {
    const { dir, at } = await withButton('update-kept');
    const next = later('later-kept', ['core/tokens.css', 'components/button.tsx']);
    writeFileSync(at('components/button.tsx'), '// mine\n');
    writeFileSync(at('components/button.css'), '/* mine too */\n');
    const shown = await run(next, dir, 'update', '--dry-run');
    assert.match(shown.text, /tokens\.css/);
    assert.equal(read(at('core/tokens.css')).endsWith(LATER), false, '--dry-run changes nothing');
    const { code, text } = await run(next, dir, 'update');
    assert.equal(code, 5, text);
    assert.match(text, /Kept crumza\/components\/button\.tsx.*npx crumza diff button/s);
    assert.doesNotMatch(text, /button\.css/, 'an edit Crumza has nothing new for is nobody else’s business');
    assert.equal(read(at('components/button.tsx')), '// mine\n');
    assert.ok(read(at('core/tokens.css')).endsWith(LATER));
    const json = JSON.parse((await run(next, dir, 'update', '--json')).text) as { ok: boolean; kept: string[] };
    assert.deepEqual([json.ok, json.kept], [false, ['crumza/components/button.tsx']]);
  });

  test('info calls it outdated, diff does not show it as a change of yours, and remove takes it without a question', async () => {
    const { dir, at } = await withButton('update-info');
    const next = later('later-info', ['components/button.tsx']);
    const info = JSON.parse((await run(next, dir, 'info', '--json')).text) as {
      items: { name: string; state: string; changed: string[] }[];
    };
    assert.deepEqual(
      info.items.find((item) => item.name === 'button'),
      { name: 'button', type: 'component', state: 'outdated', changed: [] },
    );
    assert.match((await run(next, dir, 'diff')).text, /No changes/);
    const removed = await run(next, dir, 'remove', 'button', '--yes');
    assert.equal(removed.code, 0, removed.text);
    assert.equal(existsSync(at('components/button.tsx')), false);
    assert.doesNotMatch(read(at('crumza.lock.json')), /button/);
  });

  test('says when everything is up to date, and needs a project', async () => {
    const { dir } = await withButton('update-none');
    const { code, text } = await run(registry, dir, 'update');
    assert.equal(code, 0, text);
    assert.match(text, /up to date/);
    assert.match((await run(registry, project('update-nowhere', {}), 'update')).text, /npx crumza init/);
  });

  test('line endings Git changed on Windows are no change', async () => {
    const { dir, at } = await withButton('update-crlf');
    for (const path of ['core/tokens.css', 'components/button.tsx']) {
      writeFileSync(at(path), read(at(path)).replace(/\r?\n/g, '\r\n'));
    }
    assert.match((await run(registry, dir, 'update')).text, /up to date/);
    assert.match((await run(registry, dir, 'diff')).text, /No changes/);
    assert.equal((await run(later('later-crlf', ['components/button.tsx']), dir, 'update')).code, 0);
    assert.ok(read(at('components/button.tsx')).endsWith(LATER));
  });

  test('without a record, or with one that cannot be read, a file that differs is taken as changed and kept', async () => {
    const next = later('later-unknown', ['core/tokens.css']);
    for (const record of [undefined, '<<<<<<< HEAD\n{']) {
      const { dir, at } = await withButton(`update-unknown-${record === undefined ? 'none' : 'broken'}`);
      if (record === undefined) writeFileSync(at('crumza.lock.json'), '{}');
      else writeFileSync(at('crumza.lock.json'), record);
      const { code, text } = await run(next, dir, 'update');
      assert.equal(code, 5, text);
      assert.match(text, /Kept crumza\/core\/tokens\.css/);
      if (record !== undefined) assert.match(text, /crumza\.lock\.json could not be read/);
      assert.equal(read(at('core/tokens.css')).endsWith(LATER), false);
    }
  });
});
