import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { enhanceFile, INDEX_CSS } from './managed.ts';
import type { Config } from './schema.ts';

// The section init writes into a project's AGENTS.md, between these markers. A later init rewrites what is between
// them and nothing else.
const START = '<!-- crumza:start -->';
const END = '<!-- crumza:end -->';

/**
 * How to use Crumza in this project, for coding agents: where the components live, how to add and read them, where
 * colours come from, and the MCP server. Filled in with the project's folder and framework.
 */
export function agentsSection(config: Config, tailwind: boolean): string {
  const at = (path: string): string => (config.dir === '.' ? path : `${config.dir}/${path}`);
  const react = config.framework === 'react';
  const generated = react ? [INDEX_CSS] : [INDEX_CSS, enhanceFile(config)];
  return [
    START,
    '## Crumza',
    '',
    `This project uses Crumza for ${react ? 'React' : 'plain HTML'}. Its components are source files in \`${config.dir}\`, yours to change.`,
    '',
    '- Before writing a component by hand, look for one with `npx crumza list` and add it with `npx crumza add <name>`.',
    '- `npx crumza view <name>` shows its props, its HTML attributes, its keys and an example.',
    react
      ? `- Import components from \`${at('components/<name>')}\`.`
      : `- Link \`${at(INDEX_CSS)}\` once, and call \`enhance()\` from \`${at(enhanceFile(config))}\` once at start. It wires every component on the page, now and later.`,
    `- Colour components with their \`${react ? 'tone' : 'data-tone'}\`, and your own styles with the role tokens, such as \`var(--cz-ink-2)\`, \`var(--cz-fill-1)\` and \`var(--cz-primary-9)\`. Never hard-code a colour: the brand is in \`${at('theme.css')}\`.`,
    ...(tailwind
      ? ['- With Tailwind, use the brand classes, such as `bg-primary`, `text-ink-2` and `bg-fill-1`.']
      : []),
    `- Leave ${generated.map((file) => `\`${at(file)}\``).join(' and ')} to the CLI: it rewrites ${react ? 'it' : 'them'} on every add and remove.`,
    '- Coding agents can search, view and add over MCP: `claude mcp add crumza -- npx crumza mcp`.',
    END,
  ].join('\n');
}

/** The text with the section in it: in place of the one between the markers, or after everything else. */
export function withSection(text: string, section: string): string {
  const end = text.indexOf(END);
  const start = end === -1 ? -1 : text.lastIndexOf(START, end);
  if (start !== -1) return `${text.slice(0, start)}${section}${text.slice(end + END.length)}`;
  return text.trim() === '' ? `${section}\n` : `${text.replace(/\n*$/, '\n\n')}${section}\n`;
}

/** Where the section goes: AGENTS.md, and CLAUDE.md when there is one that does not already read AGENTS.md. */
export async function agentFiles(root: string): Promise<string[]> {
  const claude = join(root, 'CLAUDE.md');
  if (!existsSync(claude)) return ['AGENTS.md'];
  const imports = /(^|\s)@(\.\/)?AGENTS\.md\b/m.test(await readFile(claude, 'utf8'));
  return imports ? ['AGENTS.md'] : ['AGENTS.md', 'CLAUDE.md'];
}

/** Writes the section into the files it belongs in, and returns their names. */
export async function writeAgents(root: string, section: string): Promise<string[]> {
  const files = await agentFiles(root);
  for (const file of files) {
    const path = join(root, file);
    const before = existsSync(path) ? await readFile(path, 'utf8') : '';
    const after = withSection(before, section);
    if (after !== before) await writeFile(path, after);
  }
  return files;
}
