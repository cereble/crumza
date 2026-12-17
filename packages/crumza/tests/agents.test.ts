import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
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
    assert.match(text, /`crumza\/components\/<name>`/);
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
