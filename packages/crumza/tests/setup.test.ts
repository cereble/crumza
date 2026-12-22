import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { writeInside } from '../src/fs-safe.ts';
import { enhanceSource } from '../src/managed.ts';
import { detect } from '../src/project.ts';
import { bench } from './helpers.ts';

const { project, crumza } = bench();
const react = { 'package.json': JSON.stringify({ dependencies: { react: '^19.2.0' } }) };

describe('init on a project as people have them', () => {
  test('one that stops part way leaves no crumza.json, so running it again finishes the job', async () => {
    const dir = project('setup-again', { ...react, 'src/index.css': 'body { margin: 0 }\n' });
    // A folder where a core file goes stops the run after the checks and before the core is written.
    mkdirSync(join(dir, 'src/crumza/core/tokens.css'), { recursive: true });
    assert.notEqual((await crumza('init', '--yes', '--cwd', dir)).code, 0);
    assert.equal(existsSync(join(dir, 'crumza.json')), false);
    rmSync(join(dir, 'src/crumza/core/tokens.css'), { recursive: true });
    const again = await crumza('init', '--yes', '--cwd', dir);
    assert.equal(again.code, 0, again.text);
    for (const file of ['crumza.json', 'src/crumza/theme.css', 'src/crumza/core/tokens.css', 'AGENTS.md']) {
      assert.ok(existsSync(join(dir, file)), file);
    }
    assert.match(readFileSync(join(dir, 'src/index.css'), 'utf8'), /@import "\.\/crumza\/crumza\.css";/);
  });

  test('says which core files it left alone because they were changed', async () => {
    const dir = project('setup-kept', { ...react, 'src/crumza/core/tokens.css': '/* mine */\n' });
    const { code, text } = await crumza('init', '--yes', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.match(text, /Kept src\/crumza\/core\/tokens\.css/);
    assert.equal(readFileSync(join(dir, 'src/crumza/core/tokens.css'), 'utf8'), '/* mine */\n');
  });

  test('reads a package.json with a byte order mark, and React as a peer dependency', async () => {
    const marked = project('setup-bom', { 'package.json': `\ufeff${react['package.json']}` });
    assert.equal((await detect(marked)).framework, 'react');
    const library = project('setup-peer', {
      'package.json': JSON.stringify({ peerDependencies: { react: '>=19' } }),
    });
    assert.equal((await detect(library)).framework, 'react');
    const configured = project('setup-config-bom', react);
    assert.equal((await crumza('init', '--yes', '--cwd', configured)).code, 0);
    const file = join(configured, 'crumza.json');
    writeFileSync(file, `\ufeff${readFileSync(file, 'utf8')}`);
    assert.equal((await crumza('info', '--cwd', configured)).code, 0);
  });
});

describe('words a command does not take', () => {
  test('are refused before anything is done, with what to run instead', async () => {
    const dir = project('stray', react);
    const init = await crumza('init', 'my-app', '--yes', '--cwd', dir);
    assert.equal(init.code, 2);
    assert.match(init.text, /init takes no names: "my-app".*--cwd/s);
    assert.equal(existsSync(join(dir, 'crumza.json')), false);
    assert.match((await crumza('list', 'button', '--cwd', dir)).text, /npx crumza search button/);
    assert.equal((await crumza('info', 'button', '--cwd', dir)).code, 2);
    assert.equal((await crumza('build', 'registry.json', 'other.json', '--cwd', dir)).code, 2);
  });
});

describe('search', () => {
  test('finds a part by what people call it, as text and as JSON, and says when Crumza has none', async () => {
    const dir = project('search', {});
    const { code, text } = await crumza('search', 'modal', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.match(text.split('\n')[0] ?? '', /^ {2}dialog/);
    const json = JSON.parse((await crumza('search', 'modal', '--json', '--cwd', dir)).text) as {
      items: { name: string; type: string; source: string; thirdParty: boolean }[];
      total: number;
    };
    assert.deepEqual([json.items[0]?.name, json.items[0]?.thirdParty, json.total], ['dialog', false, 1]);
    assert.match((await crumza('search', 'date', 'picker', '--cwd', dir)).text, /Crumza has no date picker/);
    assert.match((await crumza('search', 'zzz', '--cwd', dir)).text, /Nothing matches "zzz"/);
  });
});

describe('the files the CLI writes', () => {
  test('enhance.ts names every behaviour with a name JavaScript allows and nothing else in the file uses', () => {
    const source = enhanceSource(
      ['components/switch.ts', 'components/options.ts', 'components/root.ts', 'components/tab-bar.ts'],
      true,
    );
    const names = [...source.matchAll(/import \{ behavior as (\w+) \}/g)].map((match) => match[1] ?? '');
    assert.equal(new Set(names).size, 4);
    for (const name of names) {
      assert.ok(!['switch', 'options', 'root'].includes(name), name);
      // A name JavaScript would refuse throws here.
      assert.doesNotThrow(() => new Function(`'use strict'; const ${name} = 1;`), name);
    }
    assert.ok(names.includes('tabBar'), 'an ordinary name stays as it is');
    assert.match(source, new RegExp(`enhanceWith\\(\\[${[...names].join(', ')}\\], root, options\\)`));
  });

  test('a shorter text takes the place of a longer one whole', async () => {
    const dir = project('shorter', { 'a.css': 'a long first text\n' });
    await writeInside(dir, 'a.css', 'short\n');
    assert.equal(readFileSync(join(dir, 'a.css'), 'utf8'), 'short\n');
  });
});
