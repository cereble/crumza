import { posix } from 'node:path';
import { present, projectFile, projectFolder, readProjectFile, writeProjectFile } from './fs-safe.ts';
import { LOCK_FILE } from './lock.ts';
import { enhanceFile, INDEX_CSS } from './managed.ts';
import { depends, unmarked } from './project.ts';
import { type Config, quoted } from './schema.ts';
import { CliError } from './ui.ts';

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
  if (depends(dependencies, 'next')) return true;
  for (const file of ['vite.config.ts', 'vite.config.js', 'vite.config.mts', 'vite.config.mjs']) {
    // Only a yes or no comes of it, so a config that cannot be read safely counts as no alias.
    const text = await readProjectFile(root, file).catch(() => undefined);
    if (text && /\balias\b|tsconfigPaths|tsconfig-paths/.test(text)) return true;
  }
  return false;
}

// The head of a path alias as projects write it: a sigil and at most one short word, such as @, ~ or #app. Anything
// longer could be a sentence an agent reads as an order.
const ALIAS_HEAD = /^[@~#][a-z0-9-]{0,16}$/;

// A segment after the head: lower case, no leading dot, no brackets, short. Words an agent could read as an order,
// such as Run_npx_this, or a hidden file such as .env, never fit.
const ALIAS_PART = /^[a-z0-9][a-z0-9._-]{0,31}$/;

/** Whether `alias` is a plain path alias: a short head, then one or two plain segments, such as `@/crumza`. */
export const plainAlias = (alias: string): boolean => {
  const [head = '', ...rest] = alias.split('/');
  return ALIAS_HEAD.test(head) && rest.length >= 1 && rest.length <= 2 && rest.every((part) => ALIAS_PART.test(part));
};

// One segment of a path the section may name: no spaces, nothing a Markdown code span or a shell reads specially.
const PATH_SEGMENT = /^[A-Za-z0-9._()[\]@+-]{1,48}$/;

// Folders the section never names, in any case: they hold a tool's own files.
const NEVER_NAMED = new Set(['.git', 'node_modules']);

/** Whether `path` is a short plain relative path inside the project: at most 6 segments and 160 characters. */
export const plainPath = (path: string): boolean => {
  const parts = path.split('/');
  return (
    path.length <= 160 &&
    parts.length <= 6 &&
    parts.every(
      (part) => PATH_SEGMENT.test(part) && part !== '.' && part !== '..' && !NEVER_NAMED.has(part.toLowerCase()),
    )
  );
};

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
    // A link in place of the file is refused here: what it says would reach AGENTS.md.
    const text = await readProjectFile(root, file);
    if (text === undefined) continue;
    let config: unknown;
    try {
      config = jsonc(unmarked(text));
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
        if (!`${dir}/`.startsWith(prefix)) continue;
        // A key is the project's text: one that is not a plain alias never reaches the section.
        const alias = `${key.slice(0, -2)}/${dir.slice(prefix.length)}`;
        return plainAlias(alias) ? alias : undefined;
      }
    }
  }
  return undefined;
}

const SCRIPT_ENTRIES = ['src/main.ts', 'src/main.js', 'src/index.ts', 'src/index.js', 'main.ts', 'main.js'];

/**
 * Where a plain HTML app starts: the module script index.html loads, a usual entry file, or the page itself. A script
 * index.html names that is not a plain file inside the project is never named: undefined, and the section says to
 * import from the entry script without naming it.
 */
export async function scriptEntry(root: string): Promise<string | undefined> {
  // A link in place of index.html is refused here: the path it names would reach AGENTS.md.
  const page = await readProjectFile(root, 'index.html');
  const loaded = page && /<script\b[^>]*\btype=["']module["'][^>]*\bsrc=["']([^"']+)["']/i.exec(page)?.[1];
  const local = loaded?.replace(/^\.?\//, '');
  if (local && !/^[a-z]+:/i.test(local)) {
    // Outside the project, or not written as a plain path: the section names no file for it.
    if (!plainPath(local)) return undefined;
    if (await projectFile(root, local)) return local;
  }
  for (const file of SCRIPT_ENTRIES) if (await projectFile(root, file)) return file;
  return page === undefined ? undefined : 'index.html';
}

/** The import that brings `enhance` into `entry`, by a relative path from it. */
export function enhanceImport(config: Config, entry: string): string {
  let path = posix.relative(posix.dirname(entry), posix.join(config.dir, enhanceFile(config)));
  if (!path.startsWith('.')) path = `./${path}`;
  // A bundler finds a .ts file without its extension; a browser loading .js needs it.
  if (config.typescript && !entry.endsWith('.html')) path = path.replace(/\.ts$/, '');
  return `import { enhance } from '${path}';`;
}

/**
 * The App Router's root layout in a Next.js project, where it is or where it goes: in a real folder of the project,
 * never one reached through a link.
 */
export async function nextLayout(
  root: string,
  config: Config,
  dependencies: Readonly<Record<string, string>>,
): Promise<string | undefined> {
  if (!depends(dependencies, 'next')) return undefined;
  let app: string | undefined;
  for (const dir of ['src/app', 'app']) {
    if (await projectFolder(root, dir)) {
      app = dir;
      break;
    }
    // A link where the app folder should be: name neither it nor the one after it.
    if (await present(root, dir)) return undefined;
  }
  if (!app) return undefined;
  for (const name of ['layout.tsx', 'layout.jsx', 'layout.js']) {
    if (await projectFile(root, `${app}/${name}`)) return `${app}/${name}`;
  }
  return `${app}/${config.typescript ? 'layout.tsx' : 'layout.jsx'}`;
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

// A rule pageOverrides found: selectors and property names, as it writes them.
const RULE = /^[\w:, -]+ \{ [\w, -]+ \}$/;

/**
 * The setup with every value that came from the project's files checked once more: a value that is not a plain alias,
 * a plain relative path or a rule as pageOverrides writes it is left out, and the section words that part without it.
 */
function plainSetup(setup: Setup): Setup {
  const path = (value: string | undefined): string | undefined => (value && plainPath(value) ? value : undefined);
  const overrides =
    setup.overrides && plainPath(setup.overrides.file) && setup.overrides.rules.every((rule) => RULE.test(rule))
      ? setup.overrides
      : undefined;
  return {
    tailwind: setup.tailwind,
    enhance: setup.enhance,
    alias: setup.alias && plainAlias(setup.alias) ? setup.alias : undefined,
    entry: path(setup.entry),
    nextLayout: path(setup.nextLayout),
    overrides,
  };
}

/**
 * How to use Crumza in this project, for coding agents: where the components live, how to import, add and read them,
 * where colours come from, and the MCP server. Filled in with what init found out about the project, once each value
 * is known to be plain: nothing from the project's files is copied in raw.
 */
export function agentsSection(config: Config, found: Setup): string {
  if (!plainPath(config.dir)) {
    throw new CliError(`The crumza folder ${quoted(config.dir)} is not a plain folder inside the project.`, {
      code: 'invalid-config',
    });
  }
  const setup = plainSetup(found);
  const at = (path: string): string => `${config.dir}/${path}`;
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
    '- Before writing a component by hand, look for one with `npx crumza search <words>` and add it with `npx crumza add <name>`. `npx crumza list` shows everything.',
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
    `- Leave ${[INDEX_CSS, ...(react ? [] : [enhance])].map((name) => `\`${at(name)}\``).join(', ')} and \`${at(LOCK_FILE)}\` to the CLI: it rewrites them on every add, update and remove.`,
    '- `npx crumza@latest update` brings every file nobody changed up to date and keeps the ones you did.',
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

/**
 * Where the section goes: AGENTS.md, and CLAUDE.md when there is one that does not already read AGENTS.md. Both are
 * read and written only as real files of the project: a link in place of either is refused.
 */
export async function agentFiles(root: string): Promise<string[]> {
  const claude = await readProjectFile(root, 'CLAUDE.md');
  if (claude === undefined) return ['AGENTS.md'];
  const imports = /(^|\s)@(\.\/)?AGENTS\.md\b/m.test(claude);
  return imports ? ['AGENTS.md'] : ['AGENTS.md', 'CLAUDE.md'];
}

/** Writes the section into the files it belongs in, and returns their names. */
export async function writeAgents(root: string, section: string): Promise<string[]> {
  const files = await agentFiles(root);
  for (const file of files) {
    const before = (await readProjectFile(root, file)) ?? '';
    const after = withSection(before, section);
    if (after !== before) await writeProjectFile(root, file, after);
  }
  return files;
}
