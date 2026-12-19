import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { agentsSection } from '../src/agents.ts';
import { bench } from './helpers.ts';

const { project, crumza } = bench();

const read = (dir: string, file: string): string => readFileSync(join(dir, file), 'utf8');
const sections = (text: string): number => text.split('<!-- crumza:start -->').length - 1;

describe('init and AGENTS.md', () => {
  test("init writes a Crumza section into AGENTS.md, in the project's folder and framework", async () => {
    const dir = project('agents-react', { 'package.json': JSON.stringify({ dependencies: { react: '^19.2.0' } }) });
    assert.equal((await crumza('init', '--yes', '--cwd', dir)).code, 0);
    const text = read(dir, 'AGENTS.md');
    assert.match(text, /^<!-- crumza:start -->\n## Crumza\n[\s\S]*\n<!-- crumza:end -->\n$/);
    assert.match(text, /for React/);
    // Imports are relative paths from the importing file: a bare `crumza/...` would reach the npm package, the CLI.
    assert.match(text, /`\.\/crumza\/components\/<name>` from `App\.jsx`/);
    assert.doesNotMatch(text, /Import components (as|from) `crumza\//);
    assert.match(text, /npx crumza view guide-theming/);
    assert.ok(text.split('\n').length <= 22, `about 20 lines, not ${text.split('\n').length}`);
  });

  test('a re-run replaces only the section, once, and keeps the text around it', async () => {
    const dir = project('agents-again', { 'index.html': '<!doctype html>' });
    await crumza('init', '--yes', '--framework', 'html', '--cwd', dir);
    writeFileSync(
      join(dir, 'AGENTS.md'),
      `# Our rules\n\nTabs, not spaces.\n\n${read(dir, 'AGENTS.md')}\nKeep this.\n`,
    );
    assert.equal((await crumza('init', '--yes', '--force', '--framework', 'react', '--cwd', dir)).code, 0);
    const text = read(dir, 'AGENTS.md');
    assert.equal(sections(text), 1);
    assert.match(text, /^# Our rules\n\nTabs, not spaces\.\n\n<!-- crumza:start -->\n/);
    assert.match(text, /\n<!-- crumza:end -->\n\nKeep this\.\n$/);
    assert.match(text, /for React/, 'the section follows the new setup');
  });

  test('an existing CLAUDE.md gets the section too', async () => {
    const dir = project('agents-claude', { 'index.html': '<!doctype html>', 'CLAUDE.md': '# Notes\n' });
    const { text } = await crumza('init', '--yes', '--framework', 'html', '--cwd', dir);
    assert.match(read(dir, 'CLAUDE.md'), /^# Notes\n\n<!-- crumza:start -->\n## Crumza\n/);
    assert.match(read(dir, 'CLAUDE.md'), /enhance\(\)/);
    assert.equal(read(dir, 'CLAUDE.md').slice('# Notes\n\n'.length), read(dir, 'AGENTS.md'));
    assert.match(text, /AGENTS\.md and CLAUDE\.md/);
  });

  test('--no-agents writes neither', async () => {
    const dir = project('agents-none', { 'index.html': '<!doctype html>', 'CLAUDE.md': '# Notes\n' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    assert.ok(!existsSync(join(dir, 'AGENTS.md')));
    assert.equal(read(dir, 'CLAUDE.md'), '# Notes\n');
  });
});

describe('the section', () => {
  const html = { framework: 'html', typescript: false, dir: 'crumza' } as const;

  test('names the enhance file only once it exists, imported from the entry script', () => {
    const before = agentsSection(html, { tailwind: false, enhance: false, entry: 'main.js' });
    assert.match(before, /`crumza\/enhance\.js` appears with the first component you add/);
    const after = agentsSection(html, { tailwind: false, enhance: true, entry: 'main.js' });
    assert.match(
      after,
      /call `enhance\(\)` once at start, with `import \{ enhance \} from '\.\/crumza\/enhance\.js';` in `main\.js`/,
    );
  });

  test("a Next.js project gets the import its paths resolve, and the App Router's setup", async () => {
    const dir = project('agents-next', {
      'package.json': JSON.stringify({ dependencies: { next: '16.0.0', react: '^19.2.0' } }),
      'tsconfig.json':
        '{\n  // Made by create-next-app.\n  "compilerOptions": {\n    "paths": { "@/*": ["./src/*"] },\n  },\n}\n',
      'src/app/layout.tsx': 'export default function RootLayout() {}\n',
    });
    assert.equal((await crumza('init', '--yes', '--cwd', dir)).code, 0);
    const text = read(dir, 'AGENTS.md');
    assert.match(text, /Import components as `@\/crumza\/components\/<name>`/);
    assert.match(text, /`src\/app\/layout\.tsx`.*`themeScript`.*`suppressHydrationWarning` on `<html>`/);
    assert.match(text, /`ToastProvider` from `@\/crumza\/components\/toast`/);
    assert.match(text, /`onSelect` or `render`.*client component/);
  });
});
