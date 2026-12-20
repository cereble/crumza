import assert from 'node:assert/strict';
import {
  existsSync,
  linkSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { agentsSection, writeAgents } from '../src/agents.ts';
import { readInside, readProjectFile, writeProjectFile } from '../src/fs-safe.ts';
import { logicalFolder } from '../src/place.ts';
import { depends, findRoot, writeConfig } from '../src/project.ts';
import { bench, fifo, noFileLinks, noUnixFiles, spawnCrumza } from './helpers.ts';

// A folder's real path as the system itself gives it, which is how Crumza names one. On Windows a temp folder's path
// can hold a short name (RUNNER~1) that only the system's own answer writes out in full.
const realPath = (path: string): string => realpathSync.native(path);

// A project from someone else can carry links in place of the files init writes and every command reads. Each test
// here points one at a folder that stands for the rest of the computer, and checks that nothing there was read,
// created or changed.

const { project, crumza, registry } = bench();

interface Failure {
  readonly ok: boolean;
  readonly code: string;
  readonly message: string;
  readonly hint: string | null;
}

const failure = (text: string): Failure => JSON.parse(text) as Failure;

/** A project, and beside it a folder that stands for the rest of the computer. */
function hostile(name: string, files: Record<string, string>): { root: string; outside: string } {
  return { root: project(name, files), outside: project(`${name}-outside`, { 'victim.txt': 'mine\n' }) };
}

const html = { 'index.html': '<!doctype html>' };
const config = JSON.stringify({ framework: 'html', typescript: true, dir: 'crumza' });

describe('crumza.json is never a link', () => {
  test('init refuses a crumza.json link that points nowhere, with --force too, and creates nothing', {
    skip: noFileLinks,
  }, async () => {
    const { root, outside } = hostile('config-dangling', html);
    symlinkSync(join(outside, 'created.json'), join(root, 'crumza.json'));
    for (const force of [[], ['--force']]) {
      const { code, text } = await crumza('init', '--yes', '--json', ...force, '--cwd', root);
      assert.equal(code, 1, text);
      const error = failure(text);
      assert.equal(error.code, 'link');
      assert.match(error.message, /crumza\.json is a link/);
      assert.match(error.hint ?? '', /real file/);
      assert.doesNotMatch(text, /--force/, 'the hint never suggests writing through it');
    }
    assert.ok(!existsSync(join(outside, 'created.json')));
    assert.ok(!existsSync(join(root, 'crumza')), 'nothing was written in the project either');
    // A link to nowhere is still a crumza.json: never "no project", for any command.
    assert.equal(findRoot(root), root);
    const listed = await crumza('list', '--json', '--cwd', root);
    assert.equal(failure(listed.text).code, 'link', listed.text);
  });

  test('every command refuses a crumza.json link without reading it, and it never means "no project"', {
    skip: noFileLinks,
  }, async () => {
    const { root, outside } = hostile('config-linked', html);
    const secret = '{"auths":{"registry.example":{"auth":"c2VjcmV0"}}}\n';
    writeFileSync(join(outside, 'docker.json'), secret);
    symlinkSync(join(outside, 'docker.json'), join(root, 'crumza.json'));
    assert.equal(findRoot(root), root, 'a link is found, then refused');
    for (const command of [
      ['list'],
      ['view', 'button'],
      ['info'],
      ['add', 'button'],
      ['remove', 'button'],
      ['diff'],
      ['init', '--yes'],
      ['init', '--yes', '--force'],
    ]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', root);
      assert.equal(code, 1, `${command.join(' ')}: ${text}`);
      const error = failure(text);
      assert.equal(error.code, 'link', command.join(' '));
      assert.match(error.hint ?? '', /real file/, command.join(' '));
      assert.doesNotMatch(text, /auths|--force/, command.join(' '));
    }
    assert.equal(readFileSync(join(outside, 'docker.json'), 'utf8'), secret);
  });

  test('a crumza.json that is a folder, a named pipe or a second name of another file is refused, each in its words', {
    skip: noUnixFiles,
  }, async () => {
    const folder = project('config-folder', { 'crumza.json/x': '' });
    const pipe = project('config-pipe', html);
    fifo(join(pipe, 'crumza.json'));
    const { root, outside } = hostile('config-hard', html);
    writeFileSync(join(outside, 'config.json'), config);
    linkSync(join(outside, 'config.json'), join(root, 'crumza.json'));
    for (const [dir, words] of [
      [folder, /is a folder, where a file should be/],
      [pipe, /is not a regular file/],
      [root, /has a second name elsewhere/],
    ] as const) {
      const { code, text } = await crumza('list', '--json', '--cwd', dir);
      assert.equal(code, 1, text);
      const error = failure(text);
      assert.equal(error.code, 'link');
      assert.match(error.message, words);
      // The next step fits what is there: none of these is a link.
      assert.match(error.hint ?? '', /crumza\.json/);
      assert.doesNotMatch(error.hint ?? '', /link/);
      const init = await crumza('init', '--yes', '--force', '--json', '--cwd', dir);
      assert.equal(failure(init.text).code, 'link', init.text);
    }
    assert.equal(readFileSync(join(outside, 'config.json'), 'utf8'), config);
  });
});

describe('a folder link that came with a project never carries a command out of it', () => {
  /** A repo whose packages/ui is a link to a folder elsewhere, as a planted link to ~/.claude would be. */
  function planted(name: string): { repo: string; ui: string; away: string } {
    const repo = project(name, { 'package.json': '{}', '.git/HEAD': 'ref: refs/heads/main\n', 'packages/x': '' });
    const away = project(`${name}-away`, { 'CLAUDE.md': '# My own notes\n' });
    symlinkSync(away, join(repo, 'packages/ui'), 'junction');
    return { repo, ui: join(repo, 'packages/ui'), away };
  }

  test('--cwd through the link is refused by every command, naming the link and where it leads', async () => {
    const { ui, away } = planted('carried-cwd');
    for (const command of [
      ['init', '--yes'],
      ['add', 'button', '--yes'],
      ['remove', 'button'],
      ['diff'],
      ['info'],
      ['list'],
      ['view', 'button'],
      ['build'],
    ]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', ui);
      assert.equal(code, 1, `${command[0]}: ${text}`);
      const error = failure(text);
      assert.equal(error.code, 'link', command[0]);
      assert.match(error.message, /packages[\\/]ui is a link/, command[0]);
      assert.ok(error.message.includes(realPath(away)), `${command[0]} names the real place: ${error.message}`);
    }
    assert.deepEqual(readdirSync(away), ['CLAUDE.md']);
    assert.equal(readFileSync(join(away, 'CLAUDE.md'), 'utf8'), '# My own notes\n');
  });

  test('$PWD through the link is refused too, though the process sees only the real folder', {
    skip: process.platform === 'win32' ? 'no $PWD here' : false,
  }, async () => {
    const { ui, away } = planted('carried-pwd');
    for (const args of [
      ['add', 'badge', '--yes', '--json'],
      ['init', '--yes', '--json'],
    ]) {
      const run = await spawnCrumza(args, { cwd: away, env: { PWD: ui } });
      assert.equal(run.code, 1, run.stdout + run.stderr);
      assert.equal(failure(run.stdout).code, 'link');
    }
    assert.deepEqual(readdirSync(away), ['CLAUDE.md']);
  });

  test("a link with no project above it is the person's own, and init says the real folder it sets up", async () => {
    const real = project('own-link-real', html);
    const linked = join(real, '..', 'own-link');
    symlinkSync(real, linked, 'junction');
    const { code, text } = await crumza('init', '--yes', '--no-agents', '--json', '--cwd', linked);
    assert.equal(code, 0, text);
    assert.equal(JSON.parse(text).root, realPath(real));
    assert.ok(existsSync(join(real, 'crumza.json')));
  });

  test('the logical folder is --cwd as typed, else $PWD only when it is where the process is', () => {
    const real = project('logical-real', {});
    const linked = join(real, '..', 'logical-linked');
    symlinkSync(real, linked, 'junction');
    assert.equal(logicalFolder('sub', linked, real), join(linked, 'sub'));
    assert.equal(logicalFolder(undefined, linked, real), linked);
    assert.equal(logicalFolder(undefined, '/nowhere/else', real), undefined, 'a $PWD from elsewhere is not used');
    assert.equal(logicalFolder(undefined, 'relative', real), undefined);
    assert.equal(logicalFolder('sub', undefined, real), join(real, 'sub'));
  });

  describe('a stray package.json in the home folder, or marks above it, are not a project', () => {
    /** A home holding a stray package.json, as npm leaves one, its ~/code a link to a folder on another disk. */
    function strayHome(name: string): { home: string; code: string; env: Record<string, string> } {
      const home = project(`${name}-home`, { 'package.json': '{}' });
      const volume = project(`${name}-volume`, { 'app/index.html': '<!doctype html>' });
      symlinkSync(volume, join(home, 'code'), 'junction');
      return { home, code: join(home, 'code'), env: { HOME: home, USERPROFILE: home } };
    }

    test("a link below such a home, to a project elsewhere, is the person's own", async () => {
      const { home, code, env } = strayHome('stray');
      const run = await spawnCrumza(['init', '--yes', '--dry-run', '--json', '--cwd', join(code, 'app')], {
        cwd: home,
        env,
      });
      assert.equal(run.code, 0, run.stdout + run.stderr);
    });

    test('a repo below such a home still cannot carry a command out through its own link', async () => {
      const { home, code, env } = strayHome('stray-repo');
      const away = project('stray-repo-away', { 'CLAUDE.md': '# Mine\n' });
      const repo = join(code, 'hostile');
      mkdirSync(join(repo, 'packages'), { recursive: true });
      writeFileSync(join(repo, 'package.json'), '{}');
      symlinkSync(away, join(repo, 'packages/ui'), 'junction');
      const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', join(repo, 'packages/ui')], {
        cwd: home,
        env,
      });
      assert.equal(run.code, 1, run.stdout + run.stderr);
      assert.equal(failure(run.stdout).code, 'link');
      assert.deepEqual(readdirSync(away), ['CLAUDE.md']);
    });

    test('outside the home folder, a mark at the top of a folder still counts', async () => {
      const home = project('elsewhere-home', {});
      const workspace = project('elsewhere-workspace', { 'package.json': '{}', 'packages/x': '' });
      const away = project('elsewhere-away', { 'CLAUDE.md': '# Mine\n' });
      symlinkSync(away, join(workspace, 'packages/ui'), 'junction');
      const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', join(workspace, 'packages/ui')], {
        cwd: workspace,
        env: { HOME: home, USERPROFILE: home },
      });
      assert.equal(run.code, 1, run.stdout + run.stderr);
      assert.equal(failure(run.stdout).code, 'link');
      assert.deepEqual(readdirSync(away), ['CLAUDE.md']);
    });
  });

  test("a monorepo's link to a folder of the same repo is fine", async () => {
    const repo = project('monorepo', {
      'package.json': '{}',
      '.git/HEAD': 'ref: refs/heads/main\n',
      'shared/ui/package.json': '{}',
      'shared/ui/index.html': '<!doctype html>',
      'packages/x': '',
    });
    symlinkSync(join(repo, 'shared/ui'), join(repo, 'packages/ui'), 'junction');
    const { code, text } = await crumza('init', '--yes', '--no-agents', '--json', '--cwd', join(repo, 'packages/ui'));
    assert.equal(code, 0, text);
    assert.ok(existsSync(join(repo, 'shared/ui/crumza.json')));
  });

  test('a write through a link into another project is refused, wherever the link sits', async () => {
    const home = project('downloads-home', { 'Downloads/evil2-parent/x': '' });
    const victim = project('downloads-victim', {
      'package.json': '{}',
      '.git/HEAD': 'ref: refs/heads/main\n',
      'CLAUDE.md': '# Victim notes\n',
    });
    const evil = join(home, 'Downloads/evil2');
    symlinkSync(victim, evil, 'junction');
    const env = { HOME: home, USERPROFILE: home };
    for (const command of [['init', '--yes'], ['add', 'button', '--yes'], ['remove', 'button'], ['build']]) {
      const run = await spawnCrumza([...command, '--json', '--cwd', evil], { cwd: home, env });
      assert.equal(run.code, 1, `${command[0]}: ${run.stdout}${run.stderr}`);
      const error = failure(run.stdout);
      assert.equal(error.code, 'link', command[0]);
      assert.ok(error.message.includes(realPath(victim)), error.message);
      assert.equal(error.hint, `Run Crumza from the real folder: cd ${JSON.stringify(realPath(victim))}`);
    }
    assert.deepEqual(readdirSync(victim).sort(), ['.git', 'CLAUDE.md', 'package.json']);
    assert.equal(readFileSync(join(victim, 'CLAUDE.md'), 'utf8'), '# Victim notes\n');
    // Reading through it is not writing: info still answers.
    const info = await spawnCrumza(['info', '--json', '--cwd', evil], { cwd: home, env });
    assert.equal(info.code, 0, info.stdout + info.stderr);
  });

  test('a home folder that is a project gets the link check, and init there when reached directly', async () => {
    const home = project('ci-home', { '.git/HEAD': 'ref: refs/heads/main\n', 'index.html': '', 'packages/x': '' });
    const target = project('ci-target', { 'index.html': '' });
    symlinkSync(target, join(home, 'packages/ui'), 'junction');
    const env = { HOME: home, USERPROFILE: home };
    // A command that only reads gets the project rule alone: the home folder with .git is the project the link left.
    for (const args of [['init', '--yes'], ['list']]) {
      const carried = await spawnCrumza([...args, '--json', '--cwd', join(home, 'packages/ui')], { cwd: home, env });
      assert.equal(carried.code, 1, carried.stdout + carried.stderr);
      assert.equal(failure(carried.stdout).code, 'link');
      assert.match(failure(carried.stdout).message, /is a link inside the project at/, args[0]);
    }
    assert.deepEqual(readdirSync(target), ['index.html']);
    const heroku = project('app-home', { 'package.json': '{}', 'index.html': '' });
    const direct = await spawnCrumza(['init', '--yes', '--dry-run', '--json', '--cwd', heroku], {
      cwd: heroku,
      env: { HOME: heroku, USERPROFILE: heroku },
    });
    assert.equal(direct.code, 0, direct.stdout + direct.stderr);
  });

  describe('init through a link below the home folder', () => {
    const cd = (path: string): string => `Run Crumza from the real folder: cd ${JSON.stringify(realPath(path))}`;

    test('is refused, wherever it leads, with the real folder to run from', async () => {
      const home = project('init-below-home', {
        'Downloads/evil3/x': '',
        'Documents/notes/todo.md': '',
        'projects/x': '',
      });
      const disk = project('init-below-home-disk', { 'client/index.html': '' });
      symlinkSync(join(home, 'Documents/notes'), join(home, 'Downloads/evil3/notes'), 'junction');
      symlinkSync(join(disk, 'client'), join(home, 'projects/client'), 'junction');
      const env = { HOME: home, USERPROFILE: home };
      for (const [where, real] of [
        [join(home, 'Downloads/evil3/notes'), join(home, 'Documents/notes')],
        [join(home, 'projects/client'), join(disk, 'client')],
      ] as const) {
        const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', where], { cwd: home, env });
        assert.equal(run.code, 1, run.stdout + run.stderr);
        const error = failure(run.stdout);
        assert.equal(error.code, 'link');
        assert.equal(error.hint, cd(real));
      }
      assert.deepEqual(readdirSync(join(home, 'Documents/notes')), ['todo.md']);
      assert.deepEqual(readdirSync(join(disk, 'client')), ['index.html']);
    });

    test('a home whose only mark is package.json gets it too', async () => {
      const home = project('init-below-ci2', { 'package.json': '{}', 'packages/x': '' });
      const target = project('init-below-ci2-tgt', { 'index.html': '' });
      symlinkSync(target, join(home, 'packages/ui'), 'junction');
      const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', join(home, 'packages/ui')], {
        cwd: home,
        env: { HOME: home, USERPROFILE: home },
      });
      assert.equal(run.code, 1, run.stdout + run.stderr);
      assert.equal(failure(run.stdout).hint, cd(target));
      assert.deepEqual(readdirSync(target), ['index.html']);
    });

    test("home's own link, and a monorepo's link inside its project, still work", async () => {
      const home = project('init-own-links', {
        'code/repo/package.json': '{}',
        'code/repo/.git/HEAD': 'ref: refs/heads/main\n',
        'code/repo/shared/ui/index.html': '',
        'code/repo/packages/x': '',
      });
      const disk = project('init-own-links-disk', { 'app/index.html': '' });
      symlinkSync(disk, join(home, 'dev'), 'junction');
      symlinkSync(join(home, 'code/repo/shared/ui'), join(home, 'code/repo/packages/ui'), 'junction');
      const env = { HOME: home, USERPROFILE: home };
      for (const where of [join(home, 'dev/app'), join(home, 'code/repo/packages/ui')]) {
        const run = await spawnCrumza(['init', '--yes', '--dry-run', '--json', '--cwd', where], { cwd: home, env });
        assert.equal(run.code, 0, `${where}: ${run.stdout}${run.stderr}`);
      }
    });

    test('the other commands keep their rules through it', async () => {
      const home = project('init-others', { 'projects/x': '' });
      const disk = project('init-others-disk', { 'client/index.html': '' });
      symlinkSync(join(disk, 'client'), join(home, 'projects/client'), 'junction');
      // The fixture registry, so these runs do not need the one packaged with a built CLI.
      const env = { HOME: home, USERPROFILE: home, CRUMZA_REGISTRY_DIR: registry };
      const client = join(home, 'projects/client');
      for (const args of [['info'], ['list']]) {
        const run = await spawnCrumza([...args, '--json', '--cwd', client], { cwd: home, env });
        assert.equal(run.code, 0, `${args[0]}: ${run.stdout}${run.stderr}`);
      }
      // Set up in the real folder, then a write through the link leads into another project, as before.
      const real = join(disk, 'client');
      writeFileSync(join(real, 'crumza.json'), config);
      const added = await spawnCrumza(['add', 'button', '--yes', '--json', '--cwd', client], { cwd: home, env });
      assert.equal(added.code, 1, added.stdout + added.stderr);
      assert.equal(failure(added.stdout).code, 'link');
      assert.equal(failure(added.stdout).hint, cd(real));
      for (const args of [['info'], ['list']]) {
        const run = await spawnCrumza([...args, '--json', '--cwd', client], { cwd: home, env });
        assert.equal(run.code, 0, `${args[0]}: ${run.stdout}${run.stderr}`);
      }
    });
  });

  test('init refuses any folder inside a hidden folder of home, however it is reached', async () => {
    const home = project('hidden-home', {
      '.config/fish/config.fish': '',
      '.claude/x/notes.md': '',
      'Downloads/evil/y': '',
    });
    const env = { HOME: home, USERPROFILE: home };
    symlinkSync(join(home, '.config/fish'), join(home, 'Downloads/evil/ui'), 'junction');
    for (const where of [join(home, '.config/fish'), join(home, '.claude/x')]) {
      const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', where], { cwd: home, env });
      assert.equal(run.code, 2, `${where}: ${run.stdout}${run.stderr}`);
      assert.match(failure(run.stdout).message, /hidden folder in your home folder/);
    }
    // Reached through a link below home, it is refused at the link, before the folder is looked at.
    const linked = await spawnCrumza(['init', '--yes', '--json', '--cwd', join(home, 'Downloads/evil/ui')], {
      cwd: home,
      env,
    });
    assert.equal(failure(linked.stdout).code, 'link', linked.stdout + linked.stderr);
    assert.ok(!existsSync(join(home, '.config/fish/crumza.json')));
  });

  test('a cloud folder linked inside a home with a stray package.json still works', async () => {
    const home = project('cloud-home', { 'package.json': '{}', 'Library/CloudStorage/OneDrive/app/index.html': '' });
    symlinkSync(join(home, 'Library/CloudStorage/OneDrive'), join(home, 'OneDrive'), 'junction');
    const run = await spawnCrumza(['init', '--yes', '--dry-run', '--json', '--cwd', join(home, 'OneDrive/app')], {
      cwd: home,
      env: { HOME: home, USERPROFILE: home },
    });
    assert.equal(run.code, 0, run.stdout + run.stderr);
  });

  test('init never sets up the home folder itself, or a hidden folder right inside it', async () => {
    const home = project('fake-home', { '.claude/CLAUDE.md': '# Mine\n', 'code/app/index.html': '' });
    const env = { HOME: home, USERPROFILE: home };
    for (const where of [home, join(home, '.claude')]) {
      const run = await spawnCrumza(['init', '--yes', '--json', '--cwd', where], { cwd: home, env });
      assert.equal(run.code, 2, run.stdout + run.stderr);
      assert.match(failure(run.stdout).message, /home folder/);
    }
    assert.ok(!existsSync(join(home, 'crumza.json')) && !existsSync(join(home, '.claude/crumza.json')));
    const fine = await spawnCrumza(['init', '--yes', '--dry-run', '--json', '--cwd', join(home, 'code/app')], {
      cwd: home,
      env,
    });
    assert.equal(fine.code, 0, fine.stdout + fine.stderr);
  });
});

describe('init writes the files it owns only as real files of the project', () => {
  for (const [file, made] of [
    ['AGENTS.md', 'agents.md'],
    ['CLAUDE.md', 'bashrc'],
    ['src/index.css', 'victim.css'],
  ] as const) {
    test(`a ${file} that links out is refused before anything is written`, { skip: noFileLinks }, async () => {
      const { root, outside } = hostile(`init-${made.replace('.', '-')}`, {
        ...html,
        'src/main.ts': '',
      });
      writeFileSync(join(outside, made), 'mine\n');
      symlinkSync(join(outside, made), join(root, file));
      const { code, text } = await crumza('init', '--yes', '--framework', 'html', '--json', '--cwd', root);
      assert.equal(code, 1, text);
      assert.equal(failure(text).code, 'link');
      assert.match(failure(text).message, new RegExp(file.replace('.', '\\.')));
      assert.equal(readFileSync(join(outside, made), 'utf8'), 'mine\n');
      assert.ok(!existsSync(join(root, 'crumza.json')), 'refused before the first write');
    });
  }

  test('a linked folder on the way to the stylesheet is refused', async () => {
    const { root, outside } = hostile('init-styles-folder', html);
    writeFileSync(join(outside, 'globals.css'), 'body {}\n');
    symlinkSync(outside, join(root, 'styles'), 'junction');
    const { code, text } = await crumza('init', '--yes', '--framework', 'html', '--json', '--cwd', root);
    assert.equal(code, 1, text);
    assert.equal(failure(text).code, 'link');
    assert.equal(readFileSync(join(outside, 'globals.css'), 'utf8'), 'body {}\n');
  });

  // Each with what makes init read it: a Next.js app reads its paths from tsconfig.json.
  for (const [file, files] of [
    ['package.json', {}],
    ['tsconfig.json', { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}' }],
    ['index.html', {}],
  ] as const) {
    test(`a ${file} that links out is not read`, { skip: noFileLinks }, async () => {
      const { root, outside } = hostile(`detect-${file.replace('.', '-')}`, files);
      writeFileSync(join(outside, file), '{"compilerOptions":{"paths":{"@/*":["./*"]}},"dependencies":{}}');
      symlinkSync(join(outside, file), join(root, file));
      const { code, text } = await crumza('init', '--yes', '--json', '--cwd', root);
      assert.equal(code, 1, text);
      assert.equal(failure(text).code, 'link');
      assert.ok(!existsSync(join(root, 'crumza.json')));
    });
  }
});

describe('reads in the crumza folder', () => {
  /** A project with button added, its stylesheet then swapped for a key elsewhere by `swap`. */
  async function swapped(name: string, swap: (key: string, file: string) => void): Promise<string> {
    const { root, outside } = hostile(name, html);
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', root)).code, 0);
    assert.equal((await crumza('add', 'button', '--cwd', root)).code, 0);
    const key = join(outside, 'id_ed25519');
    writeFileSync(key, '-----BEGIN OPENSSH PRIVATE KEY-----\n');
    const file = join(root, 'crumza/components/button.css');
    unlinkSync(file);
    swap(key, file);
    return root;
  }

  test('a file in it that links out is never read', { skip: noFileLinks }, async () => {
    const root = await swapped('read-symlink', (key, file) => symlinkSync(key, file));
    for (const command of [['diff', 'button'], ['info'], ['list']]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', root);
      assert.equal(code, 1, text);
      assert.equal(failure(text).code, 'link');
      assert.doesNotMatch(text, /PRIVATE KEY/);
    }
  });

  test('a file in it with a second name elsewhere (a hard link) is never read', { skip: noUnixFiles }, async () => {
    const root = await swapped('read-hardlink', (key, file) => linkSync(key, file));
    const { code, text } = await crumza('diff', 'button', '--json', '--cwd', root);
    assert.equal(code, 1, text);
    assert.equal(failure(text).code, 'link');
    assert.doesNotMatch(text, /PRIVATE KEY/);
    await assert.rejects(readInside(join(root, 'crumza'), 'components/button.css'), /second name elsewhere/);
  });
});

describe('the files init writes refuse links themselves, whatever init checked before', () => {
  test('writeConfig and writeAgents never write through a link', { skip: noFileLinks }, async () => {
    const { root, outside } = hostile('writers-direct', {});
    for (const file of ['crumza.json', 'AGENTS.md']) {
      writeFileSync(join(outside, file), 'mine\n');
      symlinkSync(join(outside, file), join(root, file));
    }
    const config = { framework: 'html', typescript: true, dir: 'crumza' } as const;
    await assert.rejects(writeConfig(root, config), { code: 'link' });
    await assert.rejects(writeAgents(root, agentsSection(config, { tailwind: false, enhance: false })), {
      code: 'link',
    });
    for (const file of ['crumza.json', 'AGENTS.md']) assert.equal(readFileSync(join(outside, file), 'utf8'), 'mine\n');
  });

  test('a dependency named like a property of every object is not taken as listed', () => {
    assert.equal(depends({}, 'constructor'), false);
    assert.equal(depends({ react: '19' }, 'react'), true);
  });
});

describe('the safe readers and writers for project files', () => {
  test('refuse a link on the way, a link in place and a second name, and write real files', {
    skip: noUnixFiles,
  }, async () => {
    const { root, outside } = hostile('safe-project-files', {});
    writeFileSync(join(outside, 'bashrc'), 'mine\n');
    symlinkSync(outside, join(root, 'linked'));
    symlinkSync(join(outside, 'bashrc'), join(root, 'CLAUDE.md'));
    linkSync(join(outside, 'bashrc'), join(root, 'AGENTS.md'));
    for (const path of ['linked/bashrc', 'CLAUDE.md', 'AGENTS.md']) {
      await assert.rejects(readProjectFile(root, path), { code: 'link' }, path);
      await assert.rejects(writeProjectFile(root, path, 'theirs\n'), { code: 'link' }, path);
    }
    assert.equal(readFileSync(join(outside, 'bashrc'), 'utf8'), 'mine\n');
    mkdirSync(join(root, 'src'));
    await writeProjectFile(root, 'src/index.css', 'body {}\n');
    assert.equal(await readProjectFile(root, 'src/index.css'), 'body {}\n');
    assert.equal(await readProjectFile(root, 'missing.css'), undefined);
  });
});
