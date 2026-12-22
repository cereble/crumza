import assert from 'node:assert/strict';
import {
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildRegistry } from '../src/build.ts';
import { main } from '../src/cli.ts';
import { crumzaFolder, writeInside } from '../src/fs-safe.ts';
import { apply, plan, removeFiles } from '../src/install.ts';
import { emptyLock } from '../src/lock.ts';
import { readProject } from '../src/project.ts';
import type { Resolved } from '../src/registry.ts';
import type { Config, Item } from '../src/schema.ts';
import type { Output } from '../src/ui.ts';

const scratch = mkdtempSync(join(tmpdir(), 'crumza-security-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let count = 0;

/** A project with a crumza folder, and a folder outside it that must stay untouched. */
function setup(): { root: string; dir: string; outside: string } {
  count++;
  const root = join(scratch, `project-${count}`);
  const outside = join(scratch, `outside-${count}`);
  mkdirSync(join(root, 'crumza'), { recursive: true });
  mkdirSync(outside, { recursive: true });
  return { root, dir: join(root, 'crumza'), outside };
}

// A directory link; a junction on Windows, which needs no special rights.
const link = (target: string, path: string): void => symlinkSync(target, path, 'junction');

const config: Config = { framework: 'html', typescript: true, dir: 'crumza' };
const item = (path: string, content = '.card {}\n'): Item => ({
  name: 'card',
  type: 'component',
  files: [{ path, content }],
});
const resolved = (path: string, content?: string): Resolved[] => [
  { address: { kind: 'file', path: './card.json' }, item: item(path, content) },
];
const never = async (): Promise<boolean> => false;

describe('writes never leave the crumza folder through a link', () => {
  test('a linked folder inside it is refused before anything is written', async () => {
    const { dir, outside } = setup();
    link(outside, join(dir, 'keys'));
    await assert.rejects(plan(resolved('keys/authorized-keys.css'), config, dir, emptyLock()), /link/);
    assert.deepEqual(readdirSync(outside), []);
  });

  test('a link made after the plan is caught when writing', async () => {
    const { dir, outside } = setup();
    const planned = await plan(resolved('keys/authorized-keys.css'), config, dir, emptyLock());
    link(outside, join(dir, 'keys'));
    await assert.rejects(apply(planned, { overwrite: true, ask: never }, emptyLock()), /link/);
    assert.deepEqual(readdirSync(outside), []);
  });

  test('a linked file is not written through', { skip: process.platform === 'win32' }, async () => {
    const { dir, outside } = setup();
    writeFileSync(join(outside, 'bashrc'), 'mine\n');
    mkdirSync(join(dir, 'components'));
    symlinkSync(join(outside, 'bashrc'), join(dir, 'components/card.css'));
    await assert.rejects(plan(resolved('components/card.css'), config, dir, emptyLock()), /link/);
    await assert.rejects(writeInside(dir, 'components/card.css', 'theirs'), /link/);
    assert.equal(readFileSync(join(outside, 'bashrc'), 'utf8'), 'mine\n');
  });

  test('a file with a second name elsewhere (a hard link) is not written', {
    skip: process.platform === 'win32',
  }, async () => {
    const { dir, outside } = setup();
    writeFileSync(join(outside, 'bashrc'), 'mine\n');
    linkSync(join(outside, 'bashrc'), join(dir, 'crumza.css'));
    await assert.rejects(writeInside(dir, 'crumza.css', '@import "x";'), /second name elsewhere/);
    assert.equal(readFileSync(join(outside, 'bashrc'), 'utf8'), 'mine\n');
  });

  test('the files the CLI keeps are checked too', { skip: process.platform === 'win32' }, async () => {
    const { dir, outside } = setup();
    writeFileSync(join(outside, 'bashrc'), 'mine\n');
    symlinkSync(join(outside, 'bashrc'), join(dir, 'crumza.css'));
    await assert.rejects(plan(resolved('components/card.css'), config, dir, emptyLock()), /link/);
    await assert.rejects(writeInside(dir, 'crumza.css', '@import "x";'), /link/);
    assert.equal(readFileSync(join(outside, 'bashrc'), 'utf8'), 'mine\n');
  });

  test('a crumza folder that is a link, or sits under one, is refused', async () => {
    const a = setup();
    rmSync(a.dir, { recursive: true });
    link(a.outside, a.dir);
    writeFileSync(join(a.root, 'crumza.json'), JSON.stringify(config));
    await assert.rejects(readProject(a.root), /link/);
    await assert.rejects(plan(resolved('components/card.css'), config, a.dir, emptyLock()), /link/);

    const b = setup();
    link(b.outside, join(b.root, 'src'));
    await assert.rejects(crumzaFolder(b.root, 'src/crumza'), /link/);
    assert.deepEqual(readdirSync(b.outside), []);
  });

  test('a folder for Crumza must be its own, inside the project', async () => {
    const { root } = setup();
    await assert.rejects(crumzaFolder(root, '.'), /folder/);
    await assert.rejects(crumzaFolder(root, '../escaped'), /folder/);
    assert.equal(await crumzaFolder(root, 'src/crumza'), join(root, 'src/crumza'));
  });

  test('files the CLI keeps are refused whatever their case', async () => {
    const { dir } = setup();
    for (const path of ['theme.css', 'crumza.css', 'enhance.ts', 'tailwind.css']) {
      await assert.rejects(plan(resolved(path), config, dir, emptyLock()), /keeps/, path);
    }
  });
});

describe('deletes never leave the crumza folder through a link', () => {
  test('remove --force through a linked folder deletes nothing outside', async () => {
    const { dir, outside } = setup();
    writeFileSync(join(outside, 'authorized-keys.css'), 'ssh-ed25519 AAAA\n');
    link(outside, join(dir, 'keys'));
    await assert.rejects(
      removeFiles(item('keys/authorized-keys.css'), config, dir, { force: true, ask: never }, emptyLock()),
      /link/,
    );
    assert.ok(existsSync(join(outside, 'authorized-keys.css')));
  });

  test('remove still deletes real files and prunes empty folders', async () => {
    const { dir } = setup();
    const lock = emptyLock();
    const options = { overwrite: false, force: false, ask: never };
    await apply(await plan(resolved('components/deep/card.css'), config, dir, lock), options, lock);
    const { removed } = await removeFiles(item('components/deep/card.css'), config, dir, options, lock);
    assert.deepEqual(removed, ['components/deep/card.css']);
    assert.ok(!existsSync(join(dir, 'components')));
    assert.ok(existsSync(dir));
  });
});

describe('build', () => {
  const source = (name: string, files: Record<string, string>, items: unknown[]): string => {
    const dir = join(scratch, name);
    mkdirSync(dir, { recursive: true });
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(join(dir, path, '..'), { recursive: true });
      writeFileSync(join(dir, path), text);
    }
    writeFileSync(join(dir, 'registry.json'), JSON.stringify({ name: 'acme', namespace: '@acme', items }));
    return dir;
  };
  const card = [{ name: 'card', type: 'component', files: ['components/card.css'] }];

  test('--out over a folder whose items/ holds files build did not write is refused, and they stay', async () => {
    const dir = source('build-foreign', { 'components/card.css': '.card {}\n', 'src/items/notes.ts': 'mine' }, card);
    await assert.rejects(
      buildRegistry({ manifest: join(dir, 'registry.json'), out: join(dir, 'src') }),
      /did not write/,
    );
    assert.equal(readFileSync(join(dir, 'src/items/notes.ts'), 'utf8'), 'mine');

    rmSync(join(dir, 'src/items/notes.ts'));
    writeFileSync(join(dir, 'src/items/app.json'), '{"name":"app"}');
    await assert.rejects(
      buildRegistry({ manifest: join(dir, 'registry.json'), out: join(dir, 'src') }),
      /did not write/,
    );
    assert.ok(existsSync(join(dir, 'src/items/app.json')));
  });

  test('--out over its own earlier build is rebuilt, and items no longer listed go', async () => {
    const dir = source('build-again', { 'components/card.css': '.card {}\n', 'components/chip.css': '.chip {}\n' }, [
      ...card,
      { name: 'chip', type: 'component', files: ['components/chip.css'] },
    ]);
    const out = join(dir, 'public/r');
    await buildRegistry({ manifest: join(dir, 'registry.json'), out });
    writeFileSync(join(dir, 'registry.json'), JSON.stringify({ name: 'acme', namespace: '@acme', items: card }));
    await buildRegistry({ manifest: join(dir, 'registry.json'), out });
    assert.deepEqual(readdirSync(join(out, 'items')), ['card.json']);
  });

  test('a source file linked to somewhere outside the registry is refused', {
    skip: process.platform === 'win32',
  }, async () => {
    const secret = join(scratch, 'credentials');
    writeFileSync(secret, 'aws_secret_access_key = hunter2\n');
    const dir = source('build-linked', {}, card);
    mkdirSync(join(dir, 'components'));
    symlinkSync(secret, join(dir, 'components/card.css'));
    await assert.rejects(
      buildRegistry({ manifest: join(dir, 'registry.json'), out: join(dir, 'out') }),
      /link|outside/,
    );
    assert.ok(!existsSync(join(dir, 'out/items/card.json')));
  });

  test('the JavaScript twins come from the TypeScript in the project', async () => {
    const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url));
    const out = join(scratch, 'twins');
    await buildRegistry({ manifest: join(fixtures, 'registry.json'), out, allowOutside: true });
    const util = JSON.parse(readFileSync(join(out, 'items/util.json'), 'utf8')) as { files: { js?: string }[] };
    assert.ok(util.files[0]?.js);
  });

  /** Runs `crumza build` in `dir`, and returns its exit code and its JSON answer. */
  const crumzaBuild = async (
    dir: string,
    ...args: string[]
  ): Promise<{ code: number; answer: Record<string, unknown> }> => {
    const lines: string[] = [];
    const io: Output = { log: (line = '') => lines.push(line), warn: (line) => lines.push(line) };
    const code = await main(['build', ...args, '--json', '--cwd', dir], io);
    return { code, answer: JSON.parse(lines.join('\n')) as Record<string, unknown> };
  };

  test('a source folder that links out of the registry is refused, and nothing is published', async () => {
    const other = join(scratch, 'build-other-project');
    mkdirSync(join(other, 'components'), { recursive: true });
    writeFileSync(join(other, 'components/card.css'), '/* zzz-leak-zzz */\n');
    const dir = source('build-linked-dir', {}, card);
    link(other, join(dir, 'cfg'));
    writeFileSync(
      join(dir, 'registry.json'),
      JSON.stringify({ name: 'acme', namespace: '@acme', dir: 'cfg', items: card }),
    );
    const { code, answer } = await crumzaBuild(dir);
    assert.equal(code, 1, JSON.stringify(answer));
    assert.equal(answer.code, 'link');
    assert.ok(!existsSync(join(dir, 'public')));
    await assert.rejects(buildRegistry({ manifest: join(dir, 'registry.json'), out: join(dir, 'out') }), /link/);
  });

  test('an output folder that links out of the registry is refused, and nothing is written there', async () => {
    const target = join(scratch, 'build-pubtarget');
    mkdirSync(target, { recursive: true });
    const dir = source('build-linked-out', { 'components/card.css': '.card {}\n' }, card);
    link(target, join(dir, 'public'));
    const { code, answer } = await crumzaBuild(dir);
    assert.equal(code, 1, JSON.stringify(answer));
    assert.equal(answer.code, 'link');
    assert.deepEqual(readdirSync(target), []);
  });

  test('--out outside the registry is a wrong argument, unless the build is trusted to write there', async () => {
    const dir = source('build-out-outside', { 'components/card.css': '.card {}\n' }, card);
    const { code, answer } = await crumzaBuild(dir, '--out', '../build-escaped');
    assert.equal(code, 2, JSON.stringify(answer));
    assert.equal(answer.code, 'usage');
    assert.match(String(answer.message), /outside/);
    assert.ok(!existsSync(join(scratch, 'build-escaped')));
    await assert.rejects(buildRegistry({ manifest: join(dir, 'registry.json'), out: join(scratch, 'build-escaped') }), {
      code: 'usage',
    });
    await buildRegistry({
      manifest: join(dir, 'registry.json'),
      out: join(scratch, 'build-escaped'),
      allowOutside: true,
    });
    assert.ok(existsSync(join(scratch, 'build-escaped/items/card.json')));
  });

  // Only where the disk ignores case, as macOS and Windows do by default.
  const caseBlind = (() => {
    const probe = join(scratch, 'Case-Probe');
    mkdirSync(probe, { recursive: true });
    return existsSync(join(scratch, 'case-probe'));
  })();

  test('--out written in another case of a folder inside lands inside, where the disk ignores case', {
    skip: caseBlind ? false : 'this disk tells cases apart',
  }, async () => {
    const dir = source('Build-Case', { 'components/card.css': '.card {}\n' }, card);
    const { code, answer } = await crumzaBuild(dir, '--out', join(scratch, 'build-case', 'out'));
    assert.equal(code, 0, JSON.stringify(answer));
    assert.ok(existsSync(join(dir, 'out/items/card.json')));
  });

  test('a folder without registry.json is not found, exit 3', async () => {
    const empty = join(scratch, 'build-empty');
    mkdirSync(empty, { recursive: true });
    const { code, answer } = await crumzaBuild(empty);
    assert.equal(code, 3, JSON.stringify(answer));
    assert.equal(answer.code, 'not-found');
  });
});
