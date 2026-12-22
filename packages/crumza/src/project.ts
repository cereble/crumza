import { existsSync, lstatSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { crumzaFolder, present, readProjectFile, writeProjectFile } from './fs-safe.ts';
import { type Config, type Framework, parseConfig } from './schema.ts';
import { CliError } from './ui.ts';

export const CONFIG_FILE = 'crumza.json';
const SCHEMA_URL = 'https://unpkg.com/crumza/schema/config.json';

export interface Project {
  readonly root: string;
  readonly config: Config;
  /** The crumza folder, absolute. */
  readonly dir: string;
}

/** Whether anything, even a link, is at `path`: a crumza.json that is a link is found, then refused when read. */
const found = (path: string): boolean => {
  try {
    return lstatSync(path, { throwIfNoEntry: false }) !== undefined;
  } catch {
    return false;
  }
};

/**
 * The nearest folder at or above `cwd` that holds a crumza.json. Not `existsSync`, which follows links: a crumza.json
 * linked to nowhere would read as no project, and init would then write through it.
 */
export function findRoot(cwd: string): string | undefined {
  for (let dir = resolve(cwd); ; dir = dirname(dir)) {
    if (found(join(dir, CONFIG_FILE))) return dir;
    if (dirname(dir) === dir) return undefined;
  }
}

/** A file's text without the byte order mark some editors open it with, which JSON does not allow. */
export const unmarked = (text: string): string => (text.startsWith('\ufeff') ? text.slice(1) : text);

/** The project's crumza.json, read only as a real file of the project's own: a link is refused, never followed. */
export async function readProject(cwd: string): Promise<Project> {
  const root = findRoot(cwd);
  if (!root) throw new CliError('No crumza.json here or above. Run "npx crumza init" first.', { code: 'no-project' });
  const text = await readProjectFile(root, CONFIG_FILE);
  if (text === undefined) {
    throw new CliError(`${CONFIG_FILE} went away while Crumza was reading it.`, { code: 'no-project' });
  }
  let json: unknown;
  try {
    json = JSON.parse(unmarked(text));
  } catch {
    throw new CliError(`${join(root, CONFIG_FILE)} is not valid JSON.`);
  }
  const config = parseConfig(json, CONFIG_FILE);
  return { root, config, dir: await crumzaFolder(root, config.dir) };
}

export async function writeConfig(root: string, config: Config): Promise<void> {
  await writeProjectFile(root, CONFIG_FILE, `${JSON.stringify({ $schema: SCHEMA_URL, ...config }, null, 2)}\n`);
}

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export interface Detected {
  readonly framework: Framework;
  readonly typescript: boolean;
  readonly dir: string;
  /** The Tailwind major version, when the project has Tailwind. */
  readonly tailwind: number | undefined;
  readonly packageManager: PackageManager;
  readonly dependencies: Readonly<Record<string, string>>;
  /** The stylesheet the app already imports at its root, where crumza.css gets imported. */
  readonly cssEntry: string | undefined;
}

// Where frameworks keep the stylesheet their root imports: Next, Vite, React Router, Astro and others.
// Where Next.js, Vite, Astro, React Router, TanStack, Electron, Tauri and Laravel projects keep their stylesheet.
const CSS_ENTRIES = [
  'src/app/globals.css',
  'app/globals.css',
  'src/index.css',
  'src/style.css',
  'src/styles.css',
  'src/main.css',
  'src/app.css',
  'src/global.css',
  'src/globals.css',
  'src/styles/globals.css',
  'src/styles/global.css',
  'styles/globals.css',
  'styles/global.css',
  'app/app.css',
  'src/assets/main.css',
  'src/styles/app.css',
  'src/App.css',
  'app/styles/app.css',
  'app/tailwind.css',
  'src/renderer/src/assets/main.css',
  'src/renderer/index.css',
  'resources/css/app.css',
];

const LOCKFILES: readonly [string, PackageManager][] = [
  ['pnpm-lock.yaml', 'pnpm'],
  ['yarn.lock', 'yarn'],
  ['bun.lock', 'bun'],
  ['bun.lockb', 'bun'],
  ['package-lock.json', 'npm'],
];

/** The package manager whose lockfile is nearest, here or in a workspace above; npm when there is none. */
function manager(root: string): PackageManager {
  for (let dir = resolve(root); ; dir = dirname(dir)) {
    const found = LOCKFILES.find(([file]) => existsSync(join(dir, file)));
    if (found) return found[1];
    if (dirname(dir) === dir) return 'npm';
  }
}

/** The project's dependencies from package.json, read as a real file of its own; none when there is no such file. */
async function dependenciesOf(root: string): Promise<Readonly<Record<string, string>>> {
  // A link or a named pipe in place of package.json is refused here, not followed.
  const text = await readProjectFile(root, 'package.json');
  let pkg: unknown;
  try {
    pkg = JSON.parse(unmarked(text ?? '{}'));
  } catch {
    // A package.json that is not JSON tells nothing.
    return {};
  }
  const listed = (key: string): Record<string, string> => {
    const value = typeof pkg === 'object' && pkg !== null && Object.hasOwn(pkg, key) ? Reflect.get(pkg, key) : {};
    return typeof value === 'object' && value !== null ? (value as Record<string, string>) : {};
  };
  // No prototype: a package named like one of Object's own properties is only found when it is listed.
  return Object.assign(
    Object.create(null) as Record<string, string>,
    // A component library lists React as a peer: the app that uses it brings it.
    listed('peerDependencies'),
    listed('devDependencies'),
    listed('dependencies'),
  );
}

/** Whether the project lists `name` among its dependencies. */
export const depends = (dependencies: Readonly<Record<string, string>>, name: string): boolean =>
  Object.hasOwn(dependencies, name);

export async function detect(root: string): Promise<Detected> {
  const dependencies = await dependenciesOf(root);
  const tailwindRange = depends(dependencies, 'tailwindcss') ? String(dependencies.tailwindcss) : undefined;
  const tailwindMajor = tailwindRange ? Number(/(\d+)/.exec(tailwindRange)?.[1]) : undefined;
  let cssEntry: string | undefined;
  for (const file of CSS_ENTRIES) {
    // Found even when it is a link, so that it is refused when init wires it, rather than passed over for another.
    if (await present(root, file)) {
      cssEntry = file;
      break;
    }
  }
  return {
    framework: depends(dependencies, 'react') ? 'react' : 'html',
    typescript: (await present(root, 'tsconfig.json')) || depends(dependencies, 'typescript'),
    dir: (await present(root, 'src')) ? 'src/crumza' : 'crumza',
    tailwind: Number.isNaN(tailwindMajor) ? undefined : tailwindMajor,
    packageManager: manager(root),
    dependencies,
    cssEntry,
  };
}

/** The command that installs `packages` with the project's package manager. */
export const installCommand = (manager: PackageManager, packages: readonly string[]): string =>
  `${manager === 'npm' ? 'npm install' : `${manager} add`} ${packages.join(' ')}`;

export const posix = (path: string): string => path.split(sep).join('/');

/** Tailwind's preflight sits in `base`; Crumza goes between it and Tailwind's components and utilities. */
export const TAILWIND_ORDER = '@layer theme, base, crumza, components, utilities;';

/** The stylesheet without its comments, for asking what is in it. */
const uncommented = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Whether the stylesheet imports Tailwind 4 whole, as its own setup writes it. */
export const importsTailwind = (css: string): boolean => /@import\s+["']tailwindcss["']/.test(uncommented(css));

/** Where the comment that opens at `at` ends; undefined when none opens there. */
function afterComment(css: string, at: number): number | undefined {
  if (!css.startsWith('/*', at)) return undefined;
  const end = css.indexOf('*/', at + 2);
  return end === -1 ? css.length : end + 2;
}

/** Where the quoted text that opens at `at` ends. */
function afterQuoted(css: string, at: number): number {
  for (let i = at + 1; i < css.length; i++) {
    if (css[i] === '\\') i++;
    else if (css[i] === css[at]) return i + 1;
  }
  return css.length;
}

/**
 * Where the statement at `at` ends, past its semicolon, however many lines it takes: one in quotes, in brackets (an
 * address such as `url(...wght@400;500)`) or in a comment is not its end. Undefined when a block opens first.
 */
function afterStatement(css: string, at: number): number | undefined {
  let depth = 0;
  for (let i = at; i < css.length; ) {
    const char = css[i];
    const comment = depth === 0 ? afterComment(css, i) : undefined;
    if (comment !== undefined) i = comment;
    else if (char === '"' || char === "'") i = afterQuoted(css, i);
    else {
      if (char === '(') depth++;
      else if (char === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0 && char === ';') return i + 1;
      else if (depth === 0 && (char === '{' || char === '}')) return undefined;
      i++;
    }
  }
  return undefined;
}

/**
 * Where a new @import goes: after the last @charset, @import and @layer statement the stylesheet opens with, since
 * none may follow a rule, and after what else is on that line. 0 when it opens with none.
 */
function importsEnd(css: string): number {
  let end = 0;
  for (let at = 0; at < css.length; ) {
    const next = /\s/.test(css[at] ?? '') ? at + 1 : afterComment(css, at);
    if (next !== undefined) {
      at = next;
      continue;
    }
    const after = /^@(charset|import|layer)\b/i.test(css.slice(at, at + 9)) ? afterStatement(css, at) : undefined;
    if (after === undefined) break;
    end = at = after;
  }
  if (end === 0) return 0;
  const rest = /(?:[^\S\r\n]|\/\*(?:(?!\*\/)[^\r\n])*\*\/)*(?=\r?\n|$)/y;
  rest.lastIndex = end;
  return rest.test(css) ? rest.lastIndex : end;
}

/**
 * Adds `@import "<crumza.css>"` to the app's root stylesheet, after its other imports, and with Tailwind 4 the layer
 * order that keeps preflight under Crumza and utilities over it. Returns the new text, or undefined if nothing changes.
 */
export function wireCss(text: string, importPath: string, tailwind: number | undefined): string | undefined {
  const css = unmarked(text);
  const eol = css.includes('\r\n') ? '\r\n' : '\n';
  const said = uncommented(css);
  const already = [...said.matchAll(/@import\s[^;]*/gi)].some(([statement]) => statement.includes(importPath));
  const needsOrder =
    ((tailwind !== undefined && tailwind >= 4) || importsTailwind(css)) && !said.includes(TAILWIND_ORDER);
  if (already && !needsOrder) return undefined;
  let out = css;
  if (!already) {
    const line = `@import "${importPath}";`;
    const end = importsEnd(css);
    out = end === 0 ? `${line}${eol}${css}` : `${css.slice(0, end)}${eol}${line}${css.slice(end)}`;
  }
  if (needsOrder) {
    // A @charset counts only as the very first thing in the file.
    const charset = /^@charset\s+"[^"]*";(\r?\n)?/i.exec(out);
    const first = charset ? `${charset[0]}${charset[1] ? '' : eol}` : '';
    out = `${first}${TAILWIND_ORDER}${eol}${out.slice(charset?.[0].length ?? 0)}`;
  }
  return `${text.slice(0, text.length - css.length)}${out}`;
}

/** A path from one file's folder to another file, as an import specifier. */
export function specifier(fromFile: string, toFile: string): string {
  const path = posix(relative(dirname(fromFile), toFile));
  return path.startsWith('.') ? path : `./${path}`;
}
