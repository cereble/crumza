import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join, posix } from 'node:path';
import { enhanceFile, INDEX_CSS } from './managed.ts';
import type { Config } from './schema.ts';

// The section init writes into a project's AGENTS.md, between these markers. A later init rewrites what is between
// them and nothing else.
const START = '<!-- crumza:start -->';
const END = '<!-- crumza:end -->';

/** What init found out about the project, beyond crumza.json, that changes what an agent should be told. */
export interface Setup {
  readonly tailwind: boolean;
  /** Whether the enhance file is in the folder yet. Plain HTML only. */
  readonly enhance: boolean;
  /** The specifier that reaches the crumza folder through tsconfig or jsconfig `paths`, such as `@/crumza`. */
  readonly alias?: string | undefined;
  /** The file that imports `enhance`: the app's script entry, or the page itself. Plain HTML only. */
  readonly entry?: string | undefined;
  /** The Next.js root layout, when the project is on the App Router. */
  readonly nextLayout?: string | undefined;
  /** Rules in the app's stylesheet that win over Crumza's page colours and fonts. */
  readonly overrides?: { readonly file: string; readonly rules: readonly string[] } | undefined;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** JSON with comments and trailing commas, the way tsconfig.json is written. */
function jsonc(text: string): unknown {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      let end = i + 1;
      while (end < text.length && text[end] !== '"') end += text[end] === '\\' ? 2 : 1;
      out += text.slice(i, end + 1);
      i = end;
    } else if (char === '/' && text[i + 1] === '/') {
      const end = text.indexOf('\n', i);
      if (end === -1) break;
      i = end - 1;
    } else if (char === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      if (end === -1) break;
      i = end + 1;
    } else {
      out += char;
    }
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'));
}

/**
 * Whether the app's bundler reads tsconfig `paths`: Next.js does on its own, and Vite when its config sets an alias
 * or a tsconfig-paths plugin. Elsewhere a path alias satisfies TypeScript and then fails at run time.
 */
async function readsPaths(root: string, dependencies: Readonly<Record<string, string>>): Promise<boolean> {
  if ('next' in dependencies) return true;
  for (const file of ['vite.config.ts', 'vite.config.js', 'vite.config.mts', 'vite.config.mjs']) {
    const text = await readFile(join(root, file), 'utf8').catch(() => '');
    if (/\balias\b|tsconfigPaths|tsconfig-paths/.test(text)) return true;
  }
  return false;
}

/**
 * The specifier that reaches `dir` through the `paths` in tsconfig.json or jsconfig.json, such as `@/crumza` when
 * `@/*` maps to `./src/*`; undefined when no path covers it, or the bundler would not follow it.
 */
export async function importAlias(
  root: string,
  dir: string,
  dependencies: Readonly<Record<string, string>>,
): Promise<string | undefined> {
  if (!(await readsPaths(root, dependencies))) return undefined;
  for (const file of ['tsconfig.json', 'jsconfig.json']) {
    let config: unknown;
    try {
      config = jsonc(await readFile(join(root, file), 'utf8'));
    } catch {
      continue;
    }
    const options = isObject(config) && isObject(config.compilerOptions) ? config.compilerOptions : undefined;
    if (!options || !isObject(options.paths)) continue;
    const base = typeof options.baseUrl === 'string' ? options.baseUrl : '.';
    for (const [key, targets] of Object.entries(options.paths)) {
      if (!key.endsWith('/*') || !Array.isArray(targets)) continue;
      for (const target of targets) {
        if (typeof target !== 'string' || !target.endsWith('*')) continue;
        const folder = posix.normalize(posix.join(base, target.slice(0, -1)));
        const prefix = folder === '.' || folder === './' ? '' : folder.replace(/\/?$/, '/');
        if (`${dir}/`.startsWith(prefix)) return `${key.slice(0, -2)}/${dir.slice(prefix.length)}`;
      }
    }
  }
  return undefined;
}

const SCRIPT_ENTRIES = ['src/main.ts', 'src/main.js', 'src/index.ts', 'src/index.js', 'main.ts', 'main.js'];

/** Where a plain HTML app starts: the module script index.html loads, a usual entry file, or the page itself. */
export async function scriptEntry(root: string): Promise<string | undefined> {
  const page = await readFile(join(root, 'index.html'), 'utf8').catch(() => undefined);
  const loaded = page && /<script\b[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["']/i.exec(page)?.[1];
  const local = loaded?.replace(/^\.?\//, '');
  if (local && !/^[a-z]+:/i.test(local) && existsSync(join(root, local))) return local;
  return SCRIPT_ENTRIES.find((file) => existsSync(join(root, file))) ?? (page === undefined ? undefined : 'index.html');
}

/** The import that brings `enhance` into `entry`, by a relative path from it. */
export function enhanceImport(config: Config, entry: string): string {
  let path = posix.relative(posix.dirname(entry), posix.join(config.dir, enhanceFile(config)));
  if (!path.startsWith('.')) path = `./${path}`;
  // A bundler finds a .ts file without its extension; a browser loading .js needs it.
  if (config.typescript && !entry.endsWith('.html')) path = path.replace(/\.ts$/, '');
  return `import { enhance } from '${path}';`;
}

/** The App Router's root layout in a Next.js project, where it is or where it goes. */
export function nextLayout(
  root: string,
  config: Config,
  dependencies: Readonly<Record<string, string>>,
): string | undefined {
  if (!('next' in dependencies)) return undefined;
  const app = ['src/app', 'app'].find((dir) => existsSync(join(root, dir)));
  if (!app) return undefined;
  const names = ['layout.tsx', 'layout.jsx', 'layout.js'];
  const found = names.find((name) => existsSync(join(root, app, name)));
  return `${app}/${found ?? (config.typescript ? 'layout.tsx' : 'layout.jsx')}`;
}

const PAGE = /^(html|body|:root)$/;
const PAGE_PROPERTIES = new Set(['color', 'background', 'background-color', 'font', 'font-family']);

/** Where the block that opens at `open` closes. */
function closing(text: string, open: number): number {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return i;
  }
  return text.length;
}

/**
 * Rules outside every cascade layer that set the page's colours or font on html, body or :root, as app templates
 * ship them. Unlayered rules beat every layer, so they win over Crumza's. Each comes back as `body { color, ... }`.
 */
export function pageOverrides(css: string): string[] {
  const found: string[] = [];
  const walk = (text: string): void => {
    let at = 0;
    while (at < text.length) {
      const open = text.indexOf('{', at);
      if (open === -1) return;
      const statement = text.indexOf(';', at);
      if (statement !== -1 && statement < open) {
        at = statement + 1;
        continue;
      }
      const prelude = text.slice(at, open).trim();
      const close = closing(text, open);
      const body = text.slice(open + 1, close);
      if (prelude.startsWith('@')) {
        // Conditions keep their rules unlayered; a @layer block puts them under Crumza's.
        if (/^@(media|supports|container)\b/.test(prelude)) walk(body);
      } else {
        const selectors = prelude.split(',').map((selector) => selector.trim());
        const page = selectors.filter((selector) => PAGE.test(selector));
        const properties = body
          .replace(/\{[^{}]*\}/g, '')
          .split(';')
          .map((declaration) => declaration.split(':')[0]?.trim().toLowerCase() ?? '')
          .filter((property) => PAGE_PROPERTIES.has(property));
        if (page.length > 0 && properties.length > 0) {
          found.push(`${page.join(', ')} { ${[...new Set(properties)].join(', ')} }`);
        }
      }
      at = close + 1;
    }
  };
  walk(css.replace(/\/\*[\s\S]*?\*\//g, ''));
  return found;
}

/**
 * How to use Crumza in this project, for coding agents: where the components live, how to import, add and read them,
 * where colours come from, and the MCP server. Filled in with what init found out about the project.
 */
export function agentsSection(config: Config, setup: Setup): string {
  const at = (path: string): string => (config.dir === '.' ? path : `${config.dir}/${path}`);
  const react = config.framework === 'react';
  // The folder as a file in `from` imports it.
  const folderFrom = (from: string): string => {
    const path = posix.relative(posix.dirname(from), config.dir);
    return path.startsWith('.') ? path : `./${path}`;
  };
  const beside = (name: string): string => posix.join(posix.dirname(config.dir), name);
  const from = react
    ? beside(config.typescript ? 'App.tsx' : 'App.jsx')
    : setup.entry && !setup.entry.endsWith('.html')
      ? setup.entry
      : beside(config.typescript ? 'main.ts' : 'main.js');
  // Plain ES modules need the extension; bundlers and TypeScript find the file without it.
  const ext = react || config.typescript ? '' : '.js';
  const imports = setup.alias
    ? `- Import components as \`${setup.alias}/components/<name>\`, through your \`paths\`.`
    : `- Import components by a relative path from the importing file: \`${folderFrom(from)}/components/<name>${ext}\` from \`${from}\`, with one \`../\` more for each folder deeper.`;
  const enhance = enhanceFile(config);
  const wiring = setup.entry
    ? `\`${enhanceImport(config, setup.entry)}\` in \`${setup.entry}\``
    : `an import by a relative path from your entry script`;
  const html = setup.enhance
    ? `- Link \`${at(INDEX_CSS)}\` once, and call \`enhance()\` once at start, with ${wiring}. It wires every component on the page, now and later.`
    : `- Link \`${at(INDEX_CSS)}\` once. \`${at(enhance)}\` appears with the first component you add: then call its \`enhance()\` once at start, with ${wiring}.`;
  const next = setup.nextLayout
    ? [
        `- Next.js: in \`${setup.nextLayout}\`, render \`themeScript\` (\`npx crumza add theme\`) in an inline \`<script>\` in \`<head>\` with \`dangerouslySetInnerHTML\`, and put \`suppressHydrationWarning\` on \`<html>\`, since the script sets the mode before React hydrates.`,
        `- Next.js: wrap the app in \`ToastProvider\` from \`${setup.alias ?? folderFrom(setup.nextLayout)}/components/toast\` in that layout.`,
        "- Next.js: a server component cannot pass functions such as `onSelect` or `render`; put the part that needs them in a client component (`'use client'`).",
      ]
    : [];
  return [
    START,
    '## Crumza',
    '',
    `This project uses Crumza for ${react ? 'React' : 'plain HTML'}. Its components are source files in \`${config.dir}\`, yours to change.`,
    '',
    '- Before writing a component by hand, look for one with `npx crumza list` and add it with `npx crumza add <name>`.',
    '- `npx crumza view <name>` shows its props, its HTML attributes, its keys and examples for this project.',
    '- Theming, dark mode and motion have guides: `npx crumza view guide-theming`, `guide-dark-mode` and `guide-motion`.',
    imports,
    '- Never import from `crumza/...`: the `crumza` package is the CLI, and the code is in your folder.',
    ...(react ? [] : [html]),
    `- Colour components with their \`${react ? 'tone' : 'data-tone'}\`, and your own styles with the role tokens, such as \`var(--cz-ink-2)\`, \`var(--cz-fill-1)\` and \`var(--cz-primary-9)\`. Never hard-code a colour: the brand is in \`${at('theme.css')}\`.`,
    ...(setup.tailwind
      ? ['- With Tailwind, use the brand classes, such as `bg-primary`, `text-ink-2` and `bg-fill-1`.']
      : []),
    ...(setup.overrides
      ? [
          `- \`${setup.overrides.file}\` sets the page's colours or font outside any layer (\`${setup.overrides.rules.join('`, `')}\`), which wins over Crumza: remove those declarations rather than adding overrides.`,
        ]
      : []),
    ...next,
    `- Leave \`${at(INDEX_CSS)}\`${react ? '' : ` and \`${at(enhance)}\``} to the CLI: it rewrites ${react ? 'it' : 'them'} on every add and remove.`,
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
