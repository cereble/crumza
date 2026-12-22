import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildRegistry } from '../src/build.ts';
import { main } from '../src/cli.ts';
import type { Output } from '../src/ui.ts';

const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'crumza-test-'));
const registryDir = join(scratch, 'registry');
after(() => rmSync(scratch, { recursive: true, force: true }));

const json = (path: string): Record<string, unknown> => JSON.parse(readFileSync(path, 'utf8'));
const read = (...parts: string[]): string => readFileSync(join(...parts), 'utf8');

/** Runs the CLI against the fixture registry and returns its exit code and everything it printed. */
async function crumza(...args: string[]): Promise<{ code: number; text: string }> {
  const lines: string[] = [];
  const io: Output = { log: (line = '') => lines.push(line), warn: (line) => lines.push(line) };
  const code = await main(args, io, undefined, { registry: registryDir });
  return { code, text: lines.join('\n') };
}

function project(name: string, files: Record<string, string>): string {
  const dir = join(scratch, name);
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

before(async () => {
  await buildRegistry({ manifest: join(fixtures, 'registry.json'), out: registryDir, allowOutside: true });
});

describe('build', () => {
  test('TypeScript imports lose their extensions; the JavaScript twins get .js and .jsx', () => {
    const dialog = json(join(registryDir, 'items/dialog.json')) as {
      files: { path: string; content: string; js?: string }[];
    };
    const tsx = dialog.files.find((file) => file.path === 'components/dialog.tsx');
    assert.match(tsx?.content ?? '', /from '\.\/button'/);
    assert.match(tsx?.content ?? '', /from '\.\.\/lib\/util'/);
    assert.match(tsx?.js ?? '', /from '\.\/button\.jsx'/);
    assert.match(tsx?.js ?? '', /from '\.\.\/lib\/util\.js'/);
    assert.doesNotMatch(tsx?.js ?? '', /ReactNode|: string/);
    assert.match(tsx?.js ?? '', /<Button>\{close\}<\/Button>/);
  });

  test('an item needs the items its files import, found from the imports', () => {
    assert.deepEqual(json(join(registryDir, 'items/dialog.json')).registryDependencies, ['button', 'hint', 'util']);
    assert.deepEqual(json(join(registryDir, 'items/button.json')).registryDependencies, ['core', 'util']);
  });

  test('the catalog says which frameworks each item serves', () => {
    const items = (json(join(registryDir, 'index.json')).items as { name: string; frameworks: string[] }[]).map(
      ({ name, frameworks }) => [name, frameworks],
    );
    assert.deepEqual(Object.fromEntries(items), {
      core: ['react', 'html'],
      util: ['react', 'html'],
      button: ['react', 'html'],
      dialog: ['react', 'html'],
      hint: ['html'],
    });
  });

  const broken = async (files: Record<string, string>, manifest: object): Promise<string> => {
    const dir = project(`broken-${Object.keys(files).join('-').replace(/\W/g, '')}`, {
      ...files,
      'registry.json': JSON.stringify({ name: 'crumza', ...manifest }),
    });
    try {
      await buildRegistry({ manifest: join(dir, 'registry.json'), out: join(dir, 'out') });
      return '';
    } catch (error) {
      return error instanceof Error ? error.message : String(error);
    }
  };

  test('refuses an import that no item provides', async () => {
    const message = await broken(
      { 'lib/a.ts': "import { b } from './b.ts';\nexport const a = b;\n" },
      { items: [{ name: 'a', type: 'lib', files: ['lib/a.ts'] }] },
    );
    assert.match(message, /lib\/a\.ts imports \.\/b\.ts, which no item has/);
  });

  test('refuses an npm import the item does not list', async () => {
    const message = await broken(
      { 'lib/c.ts': "import { x } from 'left-pad';\nexport const c = x;\n" },
      { items: [{ name: 'c', type: 'lib', files: ['lib/c.ts'] }] },
    );
    assert.match(message, /imports left-pad: list it in c's "dependencies"/);
  });

  test('refuses a shared file that imports a React-only one', async () => {
    const message = await broken(
      { 'lib/d.ts': "import { E } from './e.tsx';\nexport const d = E;\n", 'lib/e.tsx': 'export const E = 1;\n' },
      { items: [{ name: 'd', type: 'lib', files: ['lib/d.ts', 'lib/e.tsx'] }] },
    );
    assert.match(message, /only react projects get/);
  });
});

describe('a React project in TypeScript', () => {
  let dir = '';
  before(() => {
    dir = project('react-app', {
      'package.json': JSON.stringify({ dependencies: { react: '^19.2.0', 'react-dom': '^19.2.0' } }),
      'tsconfig.json': '{}',
      'src/index.css': '@import "tailwindcss";\n\nbody {\n  margin: 0;\n}\n',
      'pnpm-lock.yaml': '',
    });
  });

  test('init writes the config, the core, the theme and the index, and imports it in the root stylesheet', async () => {
    const { code } = await crumza('init', '--yes', '--brand', '#245c46', '--cwd', dir);
    assert.equal(code, 0);
    assert.deepEqual(json(join(dir, 'crumza.json')), {
      $schema: 'https://unpkg.com/crumza/schema/config.json',
      framework: 'react',
      typescript: true,
      dir: 'src/crumza',
    });
    assert.match(read(dir, 'src/crumza/theme.css'), /--cz-brand-primary: #245c46;/);
    assert.ok(existsSync(join(dir, 'src/crumza/core/tokens.css')));
    assert.ok(!existsSync(join(dir, 'src/crumza/lib/enhance.ts')), 'the HTML-only file stays out of a React project');
    assert.equal(
      read(dir, 'src/index.css'),
      '@layer theme, base, crumza, components, utilities;\n@import "tailwindcss";\n@import "./crumza/crumza.css";\n\nbody {\n  margin: 0;\n}\n',
    );
  });

  test('Tailwind stays optional: a Tailwind project gets the layer order and no bridge unless it asks', () => {
    assert.ok(!existsSync(join(dir, 'src/crumza/tailwind.css')));
    assert.doesNotMatch(read(dir, 'src/crumza/crumza.css'), /tailwind\.css/);
  });

  test("with --tailwind the brand goes into Tailwind's theme, read live from the Crumza variables", async () => {
    const dir = project('react-tailwind', {
      'package.json': JSON.stringify({
        dependencies: { react: '^19.2.0' },
        devDependencies: { tailwindcss: '^4.1.0' },
      }),
      'src/index.css': '@import "tailwindcss";\n',
    });
    assert.equal((await crumza('init', '--yes', '--tailwind', '--cwd', dir)).code, 0);
    const bridge = read(dir, 'src/crumza/tailwind.css');
    assert.match(bridge, /@theme inline \{/);
    for (const line of [
      '--color-primary: var(--cz-primary-9);',
      '--color-on-primary: var(--cz-on-primary);',
      '--color-ink-2: var(--cz-ink-2);',
      '--color-danger-12: var(--cz-danger-12);',
      '--radius-lg: var(--cz-radius-lg);',
      '--font-sans: var(--cz-font);',
    ]) {
      assert.ok(bridge.includes(`  ${line}`), line);
    }
    assert.match(read(dir, 'src/crumza/crumza.css'), /@import "\.\/tailwind\.css";/);
  });

  test('add brings what an item needs, keeps the index in step, and leaves HTML behaviours out', async () => {
    const { code, text } = await crumza('add', 'dialog', '--cwd', dir);
    assert.equal(code, 0, text);
    for (const file of ['components/dialog.tsx', 'components/button.tsx', 'components/button.css', 'lib/util.ts']) {
      assert.ok(existsSync(join(dir, 'src/crumza', file)), file);
    }
    assert.ok(!existsSync(join(dir, 'src/crumza/components/button.ts')));
    // A dependency with nothing for React (hint) is passed over; asked for by name, it is refused.
    assert.ok(!existsSync(join(dir, 'src/crumza/components/hint.ts')));
    assert.match((await crumza('add', 'hint', '--cwd', dir)).text, /hint has nothing for react projects/);
    assert.match(read(dir, 'src/crumza/components/dialog.tsx'), /from '\.\/button'/);
    const imports = read(dir, 'src/crumza/crumza.css').match(/(?<=@import ")[^"]+/g);
    assert.deepEqual(imports, [
      './core/tokens.css',
      './theme.css',
      './components/button.css',
      './components/dialog.css',
    ]);
  });

  test('adding again changes nothing, and a file changed by hand is kept unless asked', async () => {
    assert.match((await crumza('add', 'button', '--cwd', dir)).text, /Already added: button/);
    const file = join(dir, 'src/crumza/components/button.tsx');
    writeFileSync(file, `${read(file)}// mine\n`);
    const kept = await crumza('add', 'button', '--yes', '--cwd', dir);
    assert.match(kept.text, /Kept your changes in components\/button\.tsx/);
    assert.match(read(file), /\/\/ mine/);
    assert.match((await crumza('diff', '--cwd', dir)).text, /\+\/\/ mine/);
    await crumza('add', 'button', '--overwrite', '--cwd', dir);
    assert.doesNotMatch(read(file), /\/\/ mine/);
  });

  test('remove refuses while another item needs it, and takes the files and their index lines', async () => {
    const refused = await crumza('remove', 'button', '--cwd', dir);
    assert.equal(refused.code, 1);
    assert.match(refused.text, /dialog needs button/);
    assert.equal((await crumza('remove', 'dialog', '--cwd', dir)).code, 0);
    assert.ok(!existsSync(join(dir, 'src/crumza/components/dialog.tsx')));
    assert.doesNotMatch(read(dir, 'src/crumza/crumza.css'), /dialog/);
  });

  test('info reports the project for scripts and agents', async () => {
    const report = JSON.parse((await crumza('info', '--json', '--cwd', dir)).text);
    assert.equal(report.config.framework, 'react');
    assert.equal(report.detected.packageManager, 'pnpm');
    assert.deepEqual(
      report.items.map((item: { name: string }) => item.name),
      ['core', 'util', 'button'],
    );
  });
});

describe('the plain look', () => {
  test('init --brand plain writes black and white for both modes', async () => {
    const dir = project('plain-site', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--brand', 'plain', '--cwd', dir)).code, 0);
    const theme = read(dir, 'crumza/theme.css');
    for (const line of [
      '--cz-brand-primary: #171717;',
      '--cz-brand-paper: #ffffff;',
      '--cz-brand-ink: #0a0a0a;',
      '--cz-brand-primary-dark: #fafafa;',
      '--cz-brand-paper-dark: #0a0a0a;',
      '--cz-brand-ink-dark: #fafafa;',
      '--cz-brand-danger: #dc2626;',
    ]) {
      assert.ok(theme.includes(`  ${line}`), line);
    }
    assert.match((await crumza('init', '--yes', '--brand', 'lavender', '--force', '--cwd', dir)).text, /--brand/);
  });
});

describe('Tailwind', () => {
  test('--no-tailwind is still understood, and the layer order stays', async () => {
    const dir = project('tailwind-off', {
      'package.json': JSON.stringify({
        dependencies: { react: '^19.2.0' },
        devDependencies: { tailwindcss: '^4.1.0' },
      }),
      'src/index.css': '@import "tailwindcss";\n',
    });
    assert.equal((await crumza('init', '--yes', '--no-tailwind', '--cwd', dir)).code, 0);
    assert.ok(!existsSync(join(dir, 'src/crumza/tailwind.css')));
    assert.match(read(dir, 'src/index.css'), /^@layer theme, base, crumza, components, utilities;/);
  });

  test('init says when it finds Tailwind and --tailwind was not given, and changes nothing for it', async () => {
    const files = {
      'package.json': JSON.stringify({
        dependencies: { react: '^19.2.0' },
        devDependencies: { tailwindcss: '^4.1.0' },
      }),
      'src/index.css': '@import "tailwindcss";\n',
    };
    const line = /Tailwind 4 is here: --tailwind would also give your brand to Tailwind, in src\/crumza\/tailwind\.css/;
    const dry = await crumza('init', '--dry-run', '--yes', '--cwd', project('tailwind-found-dry', files));
    assert.match(dry.text, line);
    const dryJson = JSON.parse(
      (await crumza('init', '--dry-run', '--json', '--cwd', project('tailwind-found-dj', files))).text,
    );
    assert.match(String(dryJson.tailwind), line);
    const dir = project('tailwind-found', files);
    const done = JSON.parse((await crumza('init', '--yes', '--json', '--cwd', dir)).text);
    assert.match(String(done.tailwind), line);
    assert.ok(!existsSync(join(dir, 'src/crumza/tailwind.css')), 'the default stays off');
    const asked = await crumza('init', '--yes', '--tailwind', '--cwd', project('tailwind-asked', files));
    assert.doesNotMatch(asked.text, line);
    const plain = await crumza('init', '--dry-run', '--yes', '--cwd', project('tailwind-none', { 'index.html': '' }));
    assert.doesNotMatch(plain.text, /Tailwind/);
  });

  test('--tailwind brings the bridge to a project init cannot tell uses Tailwind', async () => {
    const dir = project('tailwind-on', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--tailwind', '--cwd', dir)).code, 0);
    assert.match(read(dir, 'crumza/tailwind.css'), /@theme inline/);
  });
});

describe('a plain HTML project in JavaScript', () => {
  test('gets the JavaScript twins, the behaviours and an enhance() that wires them', async () => {
    const dir = project('html-site', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--javascript', '--cwd', dir)).code, 0);
    assert.ok(!existsSync(join(dir, 'crumza/tailwind.css')), 'no Tailwind, no bridge');
    assert.equal((await crumza('add', 'button', '--cwd', dir)).code, 0);
    // The behaviour's import of lib/enhance is for a type only, so its JavaScript twin drops it.
    assert.match(read(dir, 'crumza/components/button.js'), /from '\.\.\/lib\/util\.js'/);
    assert.ok(!existsSync(join(dir, 'crumza/components/button.tsx')));
    assert.match(read(dir, 'crumza/enhance.js'), /import \{ behavior as button \} from '\.\/components\/button\.js';/);
    // Its options reach enhanceWith, so `{ watch: false }` turns the watching off.
    assert.match(
      read(dir, 'crumza/enhance.js'),
      /function enhance\(root, options\) \{\s+return enhanceWith\(\[button\], root, options\);/,
    );
    // Without the library that wires them, no enhance is left behind to import a file that is gone.
    assert.equal((await crumza('remove', 'button', 'core', '--force', '--cwd', dir)).code, 0);
    assert.ok(!existsSync(join(dir, 'crumza/enhance.js')));
  });
});

describe('a registry that needs a key', () => {
  let url = '';
  let requests = 0;
  const server = createServer((request, response) => {
    requests++;
    if (request.headers.authorization !== 'Bearer open-sesame') {
      response.writeHead(401).end();
      return;
    }
    const item = {
      name: 'widget',
      type: 'component',
      registryDependencies: ['button'],
      files: [{ path: 'components/widget.css', content: '.cz-widget {}\n' }],
    };
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(item));
  });
  before(async () => {
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    url = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}/r/{name}.json`;
  });
  after(() => server.close());

  const keyed = (name: string, key: string | undefined, variable = 'CRUMZA_ACME_KEY'): string => {
    const dir = project(name, { 'package.json': '{}' });
    writeFileSync(
      join(dir, 'crumza.json'),
      JSON.stringify({
        framework: 'html',
        typescript: false,
        dir: 'crumza',
        registries: { '@acme': { url, headers: { authorization: `Bearer \${${variable}}` } } },
      }),
    );
    if (key) writeFileSync(join(dir, '.env.local'), `${variable}=${key}\n`);
    return dir;
  };

  test('reads the key from .env.local and brings Crumza items the remote one needs', async () => {
    const dir = keyed('keyed-ok', 'open-sesame');
    const { code, text } = await crumza('add', '@acme/widget', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.ok(existsSync(join(dir, 'crumza/components/widget.css')));
    assert.ok(existsSync(join(dir, 'crumza/components/button.css')));
  });

  test('says which variable is missing, and when the key is refused', async () => {
    assert.match(
      (await crumza('add', '@acme/widget', '--cwd', keyed('keyed-none', undefined))).text,
      /crumza\.json asks for CRUMZA_ACME_KEY, to send to 127\.0\.0\.1:\d+, and it is not set\./,
    );
    assert.match(
      (await crumza('add', '@acme/widget', '--cwd', keyed('keyed-bad', 'wrong'))).text,
      /refused the one sent/,
    );
  });

  test('an app secret in .env.local never reaches a registry a crumza.json names, and nothing else breaks', async () => {
    const before = requests;
    const dir = keyed('keyed-stripe', 'zzz-leak-zzz', 'STRIPE_SECRET_KEY');
    for (const command of [
      ['view', '@acme/widget'],
      ['add', '@acme/widget'],
    ]) {
      const { code, text } = await crumza(...command, '--json', '--cwd', dir);
      assert.equal(code, 1, text);
      const error = JSON.parse(text) as { code: string; message: string; hint: string };
      assert.equal(error.code, 'invalid-config', command[0]);
      assert.match(
        error.message,
        /^crumza\.json asks for STRIPE_SECRET_KEY, to send to 127\.0\.0\.1:\d+\. .*nothing was sent\.$/,
      );
      assert.match(error.hint, /^If you did not add 127\.0\.0\.1:\d+ yourself, remove it from crumza\.json\.$/);
      // Nothing in it helps the secret along: no renaming, no starting over.
      assert.doesNotMatch(text, /zzz-leak-zzz|rename|CRUMZA_STRIPE|--force/i);
    }
    assert.equal(requests, before, 'no request was sent');
    // Commands that do not use that registry work, and info names the problem.
    assert.equal((await crumza('view', 'button', '--cwd', dir)).code, 0);
    assert.equal((await crumza('list', '--cwd', dir)).code, 0);
    const info = JSON.parse((await crumza('info', '--json', '--cwd', dir)).text) as {
      problems: { registry: string; message: string }[];
    };
    assert.deepEqual(
      info.problems.map((problem) => problem.registry),
      ['@acme'],
    );
  });

  test('no hint tells a reader to undo what its check protects', async () => {
    const dir = project('hints', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    assert.equal((await crumza('add', 'dialog', '--cwd', dir)).code, 0);
    writeFileSync(join(dir, 'crumza/components/button.css'), '/* mine */\n');
    // Add says where the choice to replace a kept file is explained, never the command that would do it.
    const added = JSON.parse((await crumza('add', 'button', '--json', '--cwd', dir)).text).hint;
    assert.match(added, /nothing else is needed.*npx crumza diff.*npx crumza add --help/);
    const hints = [
      added,
      JSON.parse((await crumza('remove', 'button', '--json', '--cwd', dir)).text).hint,
      JSON.parse((await crumza('init', '--yes', '--framework', 'react', '--json', '--cwd', dir)).text).hint,
    ];
    for (const hint of hints) {
      assert.equal(typeof hint, 'string');
      assert.doesNotMatch(hint, /--overwrite|--force/, hint);
    }
    writeFileSync(join(dir, 'crumza.json'), JSON.stringify({ framework: 'html', typescript: true, dir: '.' }));
    const invalid = JSON.parse((await crumza('list', '--json', '--cwd', dir)).text) as { code: string; hint: string };
    assert.equal(invalid.code, 'invalid-config');
    assert.doesNotMatch(invalid.hint, /--force/);
  });

  test('Crumza Pro is reserved and says so', async () => {
    assert.match(
      (await crumza('add', '@crumza-pro/pricing', '--cwd', keyed('pro', undefined))).text,
      /Crumza Pro is not open yet/,
    );
  });
});

describe('init', () => {
  test('--dir is checked before anything is written, and the project root itself is refused', async () => {
    const dir = project('dir-checked', { 'index.html': '<!doctype html>' });
    for (const bad of ['../escaped', '.', 'src/..', '/tmp/crumza']) {
      const { code, text } = await crumza('init', '--yes', '--dir', bad, '--cwd', dir);
      assert.equal(code, 2, `${bad}: ${text}`);
    }
    // A link on the way to the folder is refused too, with its own code.
    symlinkSync(tmpdir(), join(dir, 'linked'));
    assert.equal(
      JSON.parse((await crumza('init', '--yes', '--json', '--dir', 'linked/ui', '--cwd', dir)).text).code,
      'link',
    );
    assert.ok(!existsSync(join(dir, 'crumza.json')));
    assert.ok(!existsSync(join(dir, '../escaped')));
    assert.equal((await crumza('init', '--yes', '--dir', './ui/', '--cwd', dir)).code, 0);
    assert.equal(json(join(dir, 'crumza.json')).dir, 'ui');
  });

  test('runs again quietly when crumza.json already matches the flags, and refuses when it does not', async () => {
    const dir = project('init-twice', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    const again = await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir);
    assert.equal(again.code, 0, again.text);
    assert.match(again.text, /Already set up/);
    const other = await crumza('init', '--yes', '--framework', 'react', '--json', '--cwd', dir);
    assert.equal(other.code, 1);
    assert.equal(JSON.parse(other.text).code, 'exists');
  });

  test("warns about the template's unlayered page colours and fonts, names them in AGENTS.md, and keeps them", async () => {
    const css =
      ':root {\n  font-family: system-ui;\n  color: rgba(255, 255, 255, 0.87);\n  background-color: #242424;\n}\n' +
      '@layer base {\n  body { color: red; }\n}\nbody {\n  margin: 0;\n}\n';
    const dir = project('template-css', { 'index.html': '<!doctype html>', 'src/style.css': css });
    const { code, text } = await crumza('init', '--yes', '--framework', 'html', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.match(
      text,
      /src\/style\.css sets the page's colours or font outside any layer.*:root \{ font-family, color, background-color \}/,
    );
    assert.doesNotMatch(text, /body \{/, 'layered rules and margins are fine');
    assert.match(read(dir, 'AGENTS.md'), /`src\/style\.css` sets the page's colours or font outside any layer/);
    assert.ok(read(dir, 'src/style.css').includes(css), 'the rules are still there');
  });

  test('prints the enhance import relative to the entry script', async () => {
    const dir = project('vite-html', {
      'index.html': '<!doctype html><script type="module" src="/src/main.ts"></script>',
      'src/main.ts': "import './style.css';\n",
      'tsconfig.json': '{}',
    });
    const { code, text } = await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir);
    assert.equal(code, 0, text);
    assert.match(text, /in src\/main\.ts: import \{ enhance \} from '\.\/crumza\/enhance'; enhance\(\);/);
  });
});

describe('a crumza.json value the CLI cannot use is invalid-config, for every command', () => {
  const configured = (name: string, registry: unknown): string =>
    project(name, {
      'crumza.json': JSON.stringify({
        framework: 'html',
        typescript: true,
        dir: 'crumza',
        registries: { '@acme': registry },
      }),
    });

  test('a registry over plain http elsewhere than this computer, or a variable in a header name', async () => {
    for (const [name, registry] of [
      ['config-http', 'http://ui.example.com/r/{name}.json'],
      ['config-header-name', { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-${CRUMZA_KEY}': 'k' } }],
      ['config-userinfo', 'https://me:pw@ui.example.com/r/{name}.json'],
      ['config-host', 'https://{name}.example.com/r.json'],
    ] as const) {
      const dir = configured(name, registry);
      for (const command of [['list'], ['view', '@acme/chart'], ['info']]) {
        const { code, text } = await crumza(...command, '--json', '--cwd', dir);
        assert.equal(code, 1, `${name} ${command[0]}: ${text}`);
        assert.equal(JSON.parse(text).code, 'invalid-config', `${name} ${command[0]}`);
      }
    }
  });
});

describe('arguments', () => {
  test('a URL that is not one is a wrong argument, exit 2', async () => {
    const dir = project('url-argument', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--no-agents', '--cwd', dir)).code, 0);
    for (const command of ['view', 'add']) {
      const { code, text } = await crumza(command, 'http://example.invalid:99999/x.json', '--json', '--cwd', dir);
      assert.equal(code, 2, text);
      assert.equal(JSON.parse(text).code, 'usage');
      assert.doesNotMatch(text, /Something went wrong/);
    }
  });
});
