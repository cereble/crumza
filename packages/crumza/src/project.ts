import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { crumzaFolder } from './fs-safe.ts';
import { type Config, type Framework, parseConfig } from './schema.ts';
import { CliError } from './ui.ts';

export const CONFIG_FILE = 'crumza.json';
export const SCHEMA_URL = 'https://unpkg.com/crumza/schema/config.json';

export interface Project {
  readonly root: string;
  readonly config: Config;
  /** The crumza folder, absolute. */
  readonly dir: string;
}

/** The nearest folder at or above `cwd` that holds a crumza.json. */
export function findRoot(cwd: string): string | undefined {
  for (let dir = resolve(cwd); ; dir = dirname(dir)) {
    if (existsSync(join(dir, CONFIG_FILE))) return dir;
    if (dirname(dir) === dir) return undefined;
  }
}

export async function readProject(cwd: string): Promise<Project> {
  const root = findRoot(cwd);
  if (!root) throw new CliError('No crumza.json here or above. Run "npx crumza init" first.');
  const path = join(root, CONFIG_FILE);
  let json: unknown;
  try {
    json = JSON.parse(await readFile(path, 'utf8'));
  } catch {
    throw new CliError(`${path} is not valid JSON.`);
  }
  const config = parseConfig(json, CONFIG_FILE);
  return { root, config, dir: await crumzaFolder(root, config.dir) };
}

export async function writeConfig(root: string, config: Config): Promise<void> {
  await writeFile(join(root, CONFIG_FILE), `${JSON.stringify({ $schema: SCHEMA_URL, ...config }, null, 2)}\n`);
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

export async function detect(root: string): Promise<Detected> {
  let pkg: { dependencies?: Record<string, string>; devDependencies?: Record<string, string> } = {};
  try {
    pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
  } catch {
    // A plain HTML site may have no package.json.
  }
  const dependencies = { ...pkg.devDependencies, ...pkg.dependencies };
  const has = (file: string): boolean => existsSync(join(root, file));
  const tailwindRange = dependencies.tailwindcss;
  const tailwindMajor = tailwindRange ? Number(/(\d+)/.exec(tailwindRange)?.[1]) : undefined;
  return {
    framework: 'react' in dependencies ? 'react' : 'html',
    typescript: has('tsconfig.json') || 'typescript' in dependencies,
    dir: has('src') ? 'src/crumza' : 'crumza',
    tailwind: Number.isNaN(tailwindMajor) ? undefined : tailwindMajor,
    packageManager: manager(root),
    dependencies,
    cssEntry: CSS_ENTRIES.find(has),
  };
}

/** The command that installs `packages` with the project's package manager. */
export const installCommand = (manager: PackageManager, packages: readonly string[]): string =>
  `${manager === 'npm' ? 'npm install' : `${manager} add`} ${packages.join(' ')}`;

export const posix = (path: string): string => path.split(sep).join('/');

/** Tailwind's preflight sits in `base`; Crumza goes between it and Tailwind's components and utilities. */
export const TAILWIND_ORDER = '@layer theme, base, crumza, components, utilities;';

/**
 * Adds `@import "<crumza.css>"` to the app's root stylesheet, after its other imports, and with Tailwind 4 the layer
 * order that keeps preflight under Crumza and utilities over it. Returns the new text, or undefined if nothing changes.
 */
export function wireCss(text: string, importPath: string, tailwind: number | undefined): string | undefined {
  const lines = text.split('\n');
  const already = lines.some((line) => /^\s*@import\s/.test(line) && line.includes(importPath));
  const tailwind4 = (tailwind !== undefined && tailwind >= 4) || /@import\s+["']tailwindcss["']/.test(text);
  const needsOrder = tailwind4 && !text.includes(TAILWIND_ORDER);
  if (already && !needsOrder) return undefined;
  if (!already) {
    // An @import may only follow @charset, @layer statements and other @imports.
    let at = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]?.trim() ?? '';
      if (/^@(import|charset)\s/.test(line) || /^@layer\s[^{]*;$/.test(line)) at = i + 1;
      else if (line !== '' && !line.startsWith('/*') && !line.startsWith('*') && !line.startsWith('//')) break;
    }
    lines.splice(at, 0, `@import "${importPath}";`);
  }
  if (needsOrder) {
    const charset = lines[0]?.startsWith('@charset') ? 1 : 0;
    lines.splice(charset, 0, TAILWIND_ORDER);
  }
  return lines.join('\n');
}

/** A path from one file's folder to another file, as an import specifier. */
export function specifier(fromFile: string, toFile: string): string {
  const path = posix(relative(dirname(fromFile), toFile));
  return path.startsWith('.') ? path : `./${path}`;
}
