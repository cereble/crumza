import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { COMMANDS, GLOBAL_FLAGS, OPTIONS } from '../src/help.ts';
import { CLI_VARIABLES } from '../src/registry.ts';
import { terms } from '../src/search.ts';
import { clean, EXIT_CODES } from '../src/ui.ts';
import { bench } from './helpers.ts';

const ESC = '\u001b';

const { project, crumza, registry } = bench(undefined, {
  items: [
    {
      name: 'guide-theming',
      type: 'guide',
      title: 'Theming',
      description: 'One colour sets the palette.',
      docs: '# Theming\n\nSet `--cz-brand-primary` in theme.css.',
    },
    {
      name: 'icon-bell',
      type: 'icons',
      title: 'Bell icon',
      registryDependencies: ['core'],
      files: [{ path: 'icons/bell.css', content: '.cz-icon-bell {}\n' }],
    },
    {
      // A registry's text that tries to drive the terminal: retitle the window, set the clipboard, clear the screen.
      name: 'evil',
      type: 'component',
      title: `Evil${ESC}]0;pwned\u0007`,
      description: `${ESC}[2Jcleared\r over \u009b31m`,
      docs: `# Evil\n\n${ESC}]52;c;Y3VybCBldmls\u0007Copied \u202eexe.txt`,
      frameworks: ['react'],
      files: [{ path: 'components/evil.tsx', framework: 'react', content: 'export {};\n' }],
    },
  ],
  aliases: { 'big-button': 'button', theming: 'guide-theming' },
});

const html = (name: string): string => {
  const dir = project(name, { 'index.html': '<!doctype html>' });
  return dir;
};

const parsed = (text: string): Record<string, unknown> => JSON.parse(text) as Record<string, unknown>;

describe('control characters', () => {
  test("clean keeps Crumza's colours and drops every other escape, C1 control and direction override", () => {
    const red = `${ESC}[31mred${ESC}[39m`;
    assert.equal(clean(`${red}${ESC}]52;c;AAAA\u0007${ESC}[2J\u009b2J\r\u202ex`, true), `${red}x`);
    assert.equal(clean(red, false), 'red', 'without colour, none at all');
  });

  test("a registry's title, description and docs reach the terminal without them", async () => {
    const { code, raw } = await crumza('view', 'evil');
    assert.equal(code, 0, raw);
    // biome-ignore lint/suspicious/noControlCharactersInRegex: the test looks for control characters.
    assert.doesNotMatch(raw, /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e]/);
    assert.match(raw, /Copied exe\.txt/);
  });
});

describe('--json', () => {
  test('several items print one array', async () => {
    const { code, text } = await crumza('view', 'button', 'dialog', '--json');
    assert.equal(code, 0, text);
    const items = JSON.parse(text) as { name: string }[];
    assert.deepEqual(
      items.map((item) => item.name),
      ['button', 'dialog'],
    );
  });

  test('an error is { ok: false, code, message, hint } with its own exit code', async () => {
    const missing = await crumza('view', 'buton', '--json');
    assert.equal(missing.code, 3);
    assert.deepEqual(parsed(missing.text), {
      ok: false,
      code: 'not-found',
      message: 'There is no Crumza item named "buton".',
      hint: 'Did you mean button?',
    });
    const wrong = await crumza('view', '--nope', '--json');
    assert.equal(wrong.code, 2);
    assert.equal(parsed(wrong.text).code, 'usage');
    assert.equal((await crumza('vew', 'button')).code, 2);
    assert.match((await crumza('vew', 'button')).text, /Did you mean view\?/);
  });

  test('add answers in JSON, and exits 5 when it kept a file changed by hand', async () => {
    const dir = html('json-add');
    assert.equal((await crumza('init', '--yes', '--no-agents', '--cwd', dir)).code, 0);
    const added = parsed((await crumza('add', 'button', '--json', '--cwd', dir)).text);
    assert.equal(added.ok, true);
    assert.deepEqual(added.added, ['button']);
    assert.ok((added.written as string[]).includes('crumza/components/button.css'));
    writeFileSync(join(dir, 'crumza/components/button.css'), '/* mine */\n');
    const kept = await crumza('add', 'button', '--json', '--cwd', dir);
    assert.equal(kept.code, 5);
    const result = parsed(kept.text);
    assert.equal(result.ok, false);
    assert.equal(result.code, 'kept');
    assert.deepEqual(result.kept, ['crumza/components/button.css']);
    // The hint says how to see the changes and where replacing them is explained, and an item whose files were all
    // kept was not added.
    assert.match(String(result.hint), /npx crumza diff/);
    assert.match(String(result.hint), /npx crumza add --help/);
    assert.doesNotMatch(String(result.hint), /--overwrite/);
    assert.deepEqual(result.added, []);
  });

  test("an unknown flag is said in Crumza's words, with the flags that command takes", async () => {
    const wrong = parsed((await crumza('add', 'button', '--colour', 'red', '--json')).text);
    assert.equal(wrong.code, 'usage');
    assert.equal(wrong.message, '--colour is not a flag Crumza knows.');
    assert.doesNotMatch(String(wrong.message), /positional|parseArgs/);
    for (const flag of ['--all', '--icons', '--overwrite', '--json', '--dry-run']) {
      assert.ok(String(wrong.hint).includes(flag), `${flag} in ${wrong.hint}`);
    }
    assert.doesNotMatch(String(wrong.hint), /--brand/, 'only the flags add takes');
  });

  test('a registry out of reach exits 4', async () => {
    const dir = project('json-offline', {
      'crumza.json': JSON.stringify({
        framework: 'html',
        typescript: false,
        dir: 'crumza',
        registries: { '@far': 'http://127.0.0.1:9/r/{name}.json' },
      }),
    });
    const { code, text } = await crumza('view', '@far/chart', '--json', '--cwd', dir);
    assert.equal(code, 4, text);
    assert.equal(parsed(text).code, 'network');
  });
});

describe('an invalid crumza.json', () => {
  test('is reported as invalid by every command; only a missing one means no project', async () => {
    const dir = project('invalid-config', { 'crumza.json': '{ "framework": "react",' });
    for (const command of [['list'], ['view', 'button'], ['info'], ['add', 'button'], ['diff']]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', dir);
      assert.equal(code, 1, `${command[0]}: ${text}`);
      assert.equal(parsed(text).code, 'invalid-config', command[0]);
    }
    const none = html('no-config');
    assert.equal((await crumza('list', '--cwd', none)).code, 0);
    assert.equal(parsed((await crumza('add', 'button', '--json', '--cwd', none)).text).code, 'no-project');
  });
});

describe('names', () => {
  test('take any case, and the catalog aliases', async () => {
    assert.match((await crumza('view', 'BUTTON')).text, /^Button \(component\)/m);
    assert.match((await crumza('view', 'big-button')).text, /^Button \(component\)/m);
    assert.match((await crumza('view', 'theming')).text, /^# Theming/);
  });

  test('an unknown name offers the closest, and what a synonym names', async () => {
    assert.match((await crumza('view', 'dialgo')).text, /Did you mean dialog\?/);
    assert.match((await crumza('view', 'modal')).text, /Did you mean dialog\?/);
    assert.match((await crumza('view', 'modl')).text, /Did you mean dialog\?/, 'a synonym misspelled');
  });
});

describe('guides', () => {
  test('view prints a guide; add writes nothing and says to read it', async () => {
    assert.match((await crumza('view', 'guide-theming')).text, /^# Theming\n\nSet `--cz-brand-primary`/);
    const dir = html('guide-add');
    assert.equal((await crumza('init', '--yes', '--no-agents', '--cwd', dir)).code, 0);
    const { code, text } = await crumza('add', 'guide-theming', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.match(text, /guide-theming is a guide, with nothing to add: read it with npx crumza view guide-theming/);
  });
});

describe('add --all and --icons', () => {
  test('--all adds every component and library but no icon; --icons adds the icons', async () => {
    const dir = html('bulk');
    assert.equal((await crumza('init', '--yes', '--no-agents', '--cwd', dir)).code, 0);
    assert.equal((await crumza('add', '--all', '--cwd', dir)).code, 0);
    assert.ok(existsSync(join(dir, 'crumza/components/button.css')));
    assert.ok(existsSync(join(dir, 'crumza/lib/util.js')));
    assert.ok(!existsSync(join(dir, 'crumza/icons/bell.css')));
    assert.equal((await crumza('add', '--icons', '--cwd', dir)).code, 0);
    assert.ok(existsSync(join(dir, 'crumza/icons/bell.css')));
  });
});

describe('list', () => {
  test('gives guides and libraries their own headings, sums up the icons, and filters by --kind', async () => {
    const { text } = await crumza('list');
    assert.match(text, /^Libraries\n {2}util/m);
    assert.match(text, /^Guides\n {2}guide-theming/m);
    assert.match(text, /^Icons\n {2}1 animated icon\. List them with npx crumza list --kind icons\.$/m);
    const icons = (await crumza('list', '--kind', 'icon')).text;
    assert.match(icons, /^ {2}icon-bell/m);
    assert.doesNotMatch(icons, /button/);
    assert.equal((await crumza('list', '--kind', 'widgets')).code, 2);
  });
});

describe('names that are also properties of every object', () => {
  test('are no items and no commands', async () => {
    const dir = html('object-names');
    assert.equal((await crumza('init', '--yes', '--no-agents', '--cwd', dir)).code, 0);
    for (const command of [
      ['view', 'constructor'],
      ['view', '__proto__'],
      ['view', 'toString'],
      ['view', 'hasOwnProperty'],
      ['add', 'constructor'],
      ['add', '__proto__'],
      ['remove', 'constructor'],
    ]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', dir);
      assert.equal(code, 3, `${command.join(' ')}: ${text}`);
      assert.equal(parsed(text).code, 'not-found', command.join(' '));
    }
    for (const command of ['constructor', '__proto__', 'toString']) {
      const { code, text } = await crumza(command, '--json');
      assert.equal(code, 2, `${command}: ${text}`);
      assert.equal(parsed(text).code, 'usage');
    }
    assert.deepEqual(terms('constructor')[0]?.names, []);
  });
});

describe('help for agents', () => {
  interface Doc {
    commands: { name: string; summary: string; arguments: unknown[]; flags: { name: string; about: string }[] }[];
    flags: { name: string; about: string }[];
    exitCodes: { code: string | null; exit: number; when: string }[];
    error: Record<string, unknown>;
  }

  test('--json alone, --help --json and <command> --help --json each print one JSON document', async () => {
    for (const args of [['--json'], ['--help', '--json'], ['-h', '--json']]) {
      const { code, text } = await crumza(...args);
      assert.equal(code, 0, text);
      const doc = JSON.parse(text) as Doc;
      assert.deepEqual(
        doc.commands.map((command) => command.name),
        ['init', 'add', 'update', 'remove', 'search', 'list', 'view', 'diff', 'info', 'mcp', 'build'],
      );
      for (const command of doc.commands) {
        assert.ok(command.summary && Array.isArray(command.arguments) && Array.isArray(command.flags), command.name);
      }
      for (const [name, exit] of Object.entries(EXIT_CODES)) {
        assert.ok(
          doc.exitCodes.some((row) => row.code === name && row.exit === exit),
          name,
        );
      }
      assert.deepEqual(Object.keys(doc.error), ['ok', 'code', 'message', 'hint']);
    }
    const add = JSON.parse((await crumza('add', '--help', '--json')).text) as Doc;
    assert.deepEqual(
      add.commands.map((command) => command.name),
      ['add'],
    );
    const flags = add.commands[0]?.flags.map((flag) => flag.name) ?? [];
    for (const flag of ['--all', '--icons', '--overwrite']) assert.ok(flags.includes(flag), flag);
  });

  test('the text help and the JSON name every flag the parser takes', async () => {
    const doc = JSON.parse((await crumza('--json')).text) as Doc;
    const named = new Set([...doc.flags, ...doc.commands.flatMap((command) => command.flags)].map((flag) => flag.name));
    const text = (await crumza('--help')).text;
    const perCommand = (
      await Promise.all(doc.commands.map(async (command) => (await crumza(command.name, '--help')).text))
    ).join('\n');
    for (const name of Object.keys(OPTIONS)) {
      assert.ok(named.has(`--${name}`), `--${name} in the JSON`);
      assert.ok(text.includes(`--${name}`) || perCommand.includes(`--${name}`), `--${name} in the text`);
    }
  });
});

describe('flags', () => {
  test('every command takes the flags its help lists, and refuses every other one', async () => {
    for (const command of COMMANDS) {
      for (const [name, flag] of Object.entries(OPTIONS)) {
        const args = [command.name, `--${name}`, ...(flag.type === 'string' ? ['x'] : []), '--help', '--json'];
        const { code, text } = await crumza(...args);
        const listed =
          (GLOBAL_FLAGS as readonly string[]).includes(name) || (command.flags as readonly string[]).includes(name);
        if (listed) {
          assert.equal(code, 0, `${command.name} --${name}: ${text}`);
        } else {
          assert.equal(code, 2, `${command.name} --${name}: ${text}`);
          const error = parsed(text);
          assert.equal(error.code, 'usage');
          assert.match(String(error.message), new RegExp(`--${name}.*${command.name}`));
        }
      }
    }
  });

  test('a flag that takes a value, given twice, is refused by name; a switch given twice is fine', async () => {
    for (const args of [
      ['list', '--kind', 'icons', '--kind', 'component'],
      ['init', '--dir=ui', '--dir=src/ui'],
    ]) {
      const { code, text } = await crumza(...args, '--json', '--cwd', html('repeated-flags'));
      assert.equal(code, 2, text);
      assert.equal(parsed(text).code, 'usage');
      assert.match(String(parsed(text).message), new RegExp(`--${args[1]?.replace(/^--|=.*$/g, '')}`));
    }
    assert.equal((await crumza('list', '--json', '--json')).code, 0);
  });

  test('flags that say opposite things are refused together', async () => {
    for (const pair of [
      ['--tailwind', '--no-tailwind'],
      ['--typescript', '--javascript'],
    ]) {
      const { code, text } = await crumza('init', ...pair, '--json', '--cwd', html('opposite-flags'));
      assert.equal(code, 2, text);
      assert.equal(parsed(text).code, 'usage');
    }
  });
});

describe("the CLI's own variables", () => {
  test('every CRUMZA_ variable the source reads is on the list that is never sent to a registry', () => {
    const source = fileURLToPath(new URL('../src/', import.meta.url));
    const read = readdirSync(source)
      .filter((file) => file.endsWith('.ts'))
      .flatMap((file) => [...readFileSync(join(source, file), 'utf8').matchAll(/env(?:\.|\[')(CRUMZA_\w+)/g)])
      .map((match) => match[1]);
    assert.ok(read.length > 0);
    for (const name of read) assert.ok((CLI_VARIABLES as readonly (string | undefined)[]).includes(name), name);
  });
});

describe('a closed pipe', () => {
  test('`crumza list | head -1` ends quietly', async () => {
    const bin = fileURLToPath(new URL('../src/bin.ts', import.meta.url));
    const child = spawn(process.execPath, [bin, 'list'], {
      env: { ...process.env, CRUMZA_REGISTRY_DIR: registry },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    // The reader goes away before the first line is written.
    child.stdout.destroy();
    let errors = '';
    child.stderr.on('data', (chunk) => {
      errors += String(chunk);
    });
    const code = await new Promise<number | null>((resolve) => child.on('close', resolve));
    assert.equal(errors, '');
    assert.equal(code, 0);
  });
});
