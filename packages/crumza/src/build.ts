import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { lstat, mkdir, open, readdir, readFile, realpath } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, join, posix as posixPath, relative, resolve } from 'node:path';
import { checkProjectFolder, inside, LinkError, readProjectFile, removeInside, writeInside } from './fs-safe.ts';
import { BUILTIN, Registries } from './registry.ts';
import {
  type Catalog,
  type CatalogEntry,
  checkAliases,
  FRAMEWORKS,
  type Framework,
  type Item,
  type ItemFile,
  type Manifest,
  type ManifestItem,
  NAME,
  parseCatalog,
  parseManifest,
  quoted,
} from './schema.ts';
import { CliError } from './ui.ts';

export const ITEM_SCHEMA_URL = 'https://unpkg.com/crumza/schema/item.json';

/** A guide: docs alone, added to the registry as an item of type `guide`, with no files. */
export interface Guide {
  readonly name: string;
  readonly title?: string | undefined;
  readonly description?: string | undefined;
  readonly docs: string;
}

export interface BuildOptions {
  /** The source manifest, registry.json. */
  readonly manifest: string;
  /** Where index.json and items/ go: a new folder, or one only build has written to. */
  readonly out: string;
  /**
   * TypeScript's `bin/tsc` script, which writes the JavaScript twins, run with this Node. Found from the manifest's
   * folder, as Node finds a package, when left out.
   */
  readonly tsc?: string | undefined;
  /** Formats the twins in place, given the folder that holds them. */
  readonly format?: ((dir: string) => void) | undefined;
  /** The bundled Crumza registry, for items that build on Crumza's own. */
  readonly bundled?: string | undefined;
  /** Docs in Markdown by item name, written into each item's `docs` in place of the manifest's. */
  readonly docs?: ReadonlyMap<string, string> | undefined;
  /** Guides to add as items of type `guide`. */
  readonly guides?: readonly Guide[] | undefined;
  /** Other names for items, such as docs page slugs, written into the catalog for the CLI to resolve. */
  readonly aliases?: Readonly<Record<string, string>> | undefined;
  /**
   * Lets `out` lie outside the manifest's folder, and the manifest be read as it is. Without it, as `crumza build`
   * runs, the manifest must be a real file, and its `dir` and `out` real folders inside the manifest's folder with no
   * link on the way, since a registry from someone else could point either at files elsewhere on the computer. Only
   * for a build of sources you trust, such as this repository's own, which writes into a sibling package.
   */
  readonly allowOutside?: boolean | undefined;
}

export interface BuildResult {
  readonly items: number;
  readonly files: number;
  readonly warnings: readonly string[];
}

const CODE = /\.(ts|tsx)$/;
// Static imports and re-exports, side-effect imports and dynamic imports, with the specifier in group 3.
const IMPORT = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])([^'"\n]+)\2/g;
// React and its own packages come with every React project.
const PROVIDED = new Set(['react', 'react-dom']);

const packageName = (specifier: string): string =>
  specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : (specifier.split('/')[0] ?? specifier);

const dependencyName = (dependency: string): string =>
  dependency.startsWith('@') ? `@${dependency.slice(1).split('@')[0]}` : (dependency.split('@')[0] ?? dependency);

const frameworkOf = (path: string, declared: Framework | undefined): Framework | undefined =>
  declared ?? (/\.(tsx|jsx)$/.test(path) ? 'react' : undefined);

/** Finds a binary in node_modules/.bin at or above `from`. */
export function findBin(name: string, from: string): string | undefined {
  for (let dir = resolve(from); ; dir = dirname(dir)) {
    const bin = join(dir, 'node_modules', '.bin', name);
    if (existsSync(bin)) return bin;
    if (dirname(dir) === dir) return undefined;
  }
}

/**
 * TypeScript's own `bin/tsc` script, found from `from` as Node finds a package, to run with `process.execPath`: not a
 * `.bin` shim, which Windows cannot start directly, and not whatever another tool put on the way up.
 */
export function findTypeScript(from: string): string | undefined {
  try {
    const require = createRequire(join(from, 'package.json'));
    const manifest = require.resolve('typescript/package.json');
    const pkg = JSON.parse(readFileSync(manifest, 'utf8')) as { bin?: string | Record<string, string> };
    const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.tsc;
    return bin ? join(dirname(manifest), bin) : undefined;
  } catch {
    return undefined;
  }
}

interface Source {
  readonly item: ManifestItem;
  readonly path: string;
  readonly framework: Framework | undefined;
  readonly text: string;
}

/** Relative specifiers in a file, each with the source path it points at, if any file has that path. */
function relativeImports(
  file: Source,
  paths: ReadonlySet<string>,
): { specifier: string; target: string | undefined }[] {
  const out: { specifier: string; target: string | undefined }[] = [];
  for (const match of file.text.matchAll(IMPORT)) {
    const specifier = match[3] ?? '';
    if (!specifier.startsWith('./') && !specifier.startsWith('../')) continue;
    const base = posixPath.normalize(posixPath.join(posixPath.dirname(file.path), specifier));
    const target = [base, `${base}.ts`, `${base}.tsx`].find((candidate) => paths.has(candidate));
    out.push({ specifier, target: target ?? (base.startsWith('..') ? undefined : base) });
  }
  return out;
}

/**
 * Rewrites relative specifiers that point at code. Sources import with the real extension, so the mapping is exact:
 * TypeScript drops it, JavaScript takes `.js` for `.ts` and `.jsx` for `.tsx`. A specifier written without one is
 * matched to a file, the importer's own kind first.
 */
function rewrite(text: string, from: string, codePaths: ReadonlySet<string>, language: 'ts' | 'js'): string {
  return text.replace(IMPORT, (whole, lead: string, quote: string, specifier: string) => {
    if (!specifier.startsWith('./') && !specifier.startsWith('../')) return whole;
    let bare = specifier;
    let ext = CODE.exec(specifier)?.[1];
    if (ext) bare = specifier.slice(0, -(ext.length + 1));
    else {
      const base = posixPath.normalize(posixPath.join(posixPath.dirname(from), specifier));
      const order = from.endsWith('.tsx') ? ['tsx', 'ts'] : ['ts', 'tsx'];
      ext = order.find((candidate) => codePaths.has(`${base}.${candidate}`));
      if (!ext) return whole;
    }
    const next = language === 'ts' ? bare : `${bare}${ext === 'tsx' ? '.jsx' : '.js'}`;
    return `${lead}${quote}${next}${quote}`;
  });
}

/** Emits a JavaScript twin of every TypeScript file with `tsc`: types gone, JSX and comments kept. */
function emitTwins(
  files: ReadonlyMap<string, string>,
  tsc: string,
  format: BuildOptions['format'],
): Map<string, string> {
  const work = mkdtempSync(join(tmpdir(), 'crumza-build-'));
  try {
    for (const [path, text] of files) {
      const target = join(work, 'src', path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text);
    }
    const compilerOptions = {
      target: 'esnext',
      module: 'esnext',
      moduleResolution: 'bundler',
      jsx: 'preserve',
      noCheck: true,
      noEmit: false,
      isolatedModules: true,
      removeComments: false,
      skipLibCheck: true,
      types: [],
      newLine: 'lf',
      rootDir: 'src',
      outDir: 'out',
    };
    // Listed one by one: from a glob, TypeScript keeps only one of button.ts and button.tsx.
    const list = [...files.keys()].map((path) => `src/${path}`);
    writeFileSync(join(work, 'tsconfig.json'), JSON.stringify({ compilerOptions, files: list }));
    try {
      execFileSync(process.execPath, [tsc, '-p', join(work, 'tsconfig.json')], { stdio: 'pipe' });
    } catch (error) {
      const output = error instanceof Error && 'stdout' in error ? String(error.stdout) : '';
      throw new CliError(`TypeScript could not write the JavaScript twins.\n${output}`.trim());
    }
    format?.(join(work, 'out'));
    const twins = new Map<string, string>();
    for (const path of files.keys()) {
      twins.set(path, readFileSync(join(work, 'out', path.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js')), 'utf8'));
    }
    return twins;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

// How every item file build writes begins: the mark that it, and nothing else, wrote the file.
const ITEM_MARK = `{\n  "$schema": ${JSON.stringify(ITEM_SCHEMA_URL)}`;

async function begins(path: string, mark: string): Promise<boolean> {
  const handle = await open(path, 'r');
  try {
    const buffer = Buffer.alloc(Buffer.byteLength(mark));
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    return buffer.subarray(0, bytesRead).toString('utf8') === mark;
  } finally {
    await handle.close();
  }
}

/**
 * The item files an earlier build left in `out`. Anything else in `items/`, or an index.json that is not a catalog,
 * refuses the build: `--out src` must never replace someone's own files.
 */
async function earlierBuild(out: string): Promise<string[]> {
  const foreign = (name: string): CliError =>
    new CliError(
      `${name} is in ${out}, and crumza build did not write it. Build into a new folder, or one only build has written to.`,
    );
  const index = await lstat(join(out, 'index.json')).catch(() => undefined);
  if (index) {
    let catalog = false;
    try {
      catalog =
        index.isFile() &&
        parseCatalog(JSON.parse(await readFile(join(out, 'index.json'), 'utf8')), 'index') !== undefined;
    } catch {
      catalog = false;
    }
    if (!catalog) throw foreign('index.json');
  }
  const items = join(out, 'items');
  const folder = await lstat(items).catch(() => undefined);
  if (!folder) return [];
  if (!folder.isDirectory()) throw foreign('items');
  const names: string[] = [];
  for (const entry of await readdir(items, { withFileTypes: true })) {
    const ours = entry.isFile() && entry.name.endsWith('.json') && (await begins(join(items, entry.name), ITEM_MARK));
    if (!ours) throw foreign(`items/${entry.name}`);
    names.push(entry.name);
  }
  return names;
}

/** Where `path` really is: its nearest existing folder resolved, as the disk spells it, then the rest as written. */
async function whereReally(path: string): Promise<string> {
  const rest: string[] = [];
  for (let at = path; ; at = dirname(at)) {
    try {
      return join(await realpath(at), ...rest);
    } catch {
      if (dirname(at) === at) return path;
      rest.unshift(basename(at));
    }
  }
}

/**
 * The folder `path` names inside `home`, refused when it is outside it, or a link or a file is on the way: a build
 * reads its sources from here or writes the registry here, and must not be steered elsewhere. A path written in
 * another case of a folder inside, on a disk that ignores case, is compared by where it really is.
 */
async function folderInside(home: string, path: string, what: string): Promise<void> {
  if (relative(home, path) === '') return;
  let base = home;
  let rel = relative(home, path);
  if (!inside(home, path)) {
    base = await realpath(home).catch(() => home);
    const real = await whereReally(path);
    if (real !== base && !inside(base, real)) {
      throw new CliError(`The ${what} ${path} is outside the project, ${home}, where registry.json is.`, {
        code: 'usage',
        hint: 'Use a folder inside it: --out public/r, for example.',
      });
    }
    rel = relative(base, real);
    if (rel === '') return;
  }
  // Each folder on the way, the last one too, is checked as a folder with no link. The registry's own folder may be
  // reached through one: that is the person's choice.
  await checkProjectFolder(base, rel.split(/[\\/]/).join('/'));
}

/** The manifest's text: a real file in its folder when the build is not trusted, or as it is when it is. */
async function manifestText(path: string, trusted: boolean): Promise<string> {
  let text: string | undefined;
  try {
    text = trusted ? await readFile(path, 'utf8') : await readProjectFile(dirname(path), basename(path));
  } catch (error) {
    if (error instanceof LinkError || code(error) !== 'ENOENT') throw error;
  }
  if (text === undefined) {
    throw new CliError(`There is no ${basename(path)} in ${dirname(path)}.`, {
      code: 'not-found',
      hint: 'Run build in the folder of your registry.json, or name the manifest: "npx crumza build path/registry.json".',
    });
  }
  return text;
}

const code = (error: unknown): string | undefined =>
  error instanceof Error && 'code' in error ? String(error.code) : undefined;

/** Builds a registry from its source manifest: index.json for listing, and one JSON file per item. */
export async function buildRegistry(options: BuildOptions): Promise<BuildResult> {
  const manifestPath = resolve(options.manifest);
  const trusted = options.allowOutside === true;
  const home = dirname(manifestPath);
  let json: unknown;
  try {
    json = JSON.parse(await manifestText(manifestPath, trusted));
  } catch (error) {
    if (error instanceof CliError) throw error;
    throw new CliError(`${manifestPath} is not valid JSON.`);
  }
  const manifest: Manifest = parseManifest(json, 'registry.json');
  const own = manifest.name === 'crumza';
  const namespace = own ? BUILTIN : manifest.namespace;
  const sourceDir = resolve(home, manifest.dir ?? '.');
  const out = resolve(options.out);
  if (!trusted) {
    await folderInside(home, sourceDir, 'source folder');
    await folderInside(home, out, 'output folder');
  }
  const realSource = await realpath(sourceDir).catch(() => sourceDir);
  const warnings: string[] = [];

  const guides: ManifestItem[] = (options.guides ?? []).map((guide) => {
    if (!NAME.test(guide.name)) throw new CliError(`The guide ${quoted(guide.name)} needs a name like guide-theming.`);
    const { name, title, description, docs } = guide;
    return {
      name,
      type: 'guide',
      ...(title === undefined ? {} : { title }),
      ...(description === undefined ? {} : { description }),
      docs,
      files: [],
    };
  });
  const all: readonly ManifestItem[] = [...manifest.items, ...guides];

  const names = new Set<string>();
  const owner = new Map<string, ManifestItem>();
  const sources: Source[] = [];
  for (const item of all) {
    if (names.has(item.name)) throw new CliError(`Two items are named ${item.name}.`);
    names.add(item.name);
    for (const entry of item.files) {
      const path = typeof entry === 'string' ? entry : entry.path;
      if (owner.has(path)) throw new CliError(`${path} is in both ${owner.get(path)?.name} and ${item.name}.`);
      owner.set(path, item);
      let text: string;
      let real: string;
      try {
        real = await realpath(join(sourceDir, path));
      } catch {
        throw new CliError(`${item.name} lists ${path}, which is not in ${sourceDir}.`);
      }
      // Build publishes what it reads: a link to a file elsewhere (a key, a credentials file) must not ride along.
      if (!inside(realSource, real)) {
        throw new LinkError(
          `${path} is a link to a file outside ${sourceDir}, so it was not published.`,
          'If you did not make that link yourself, remove it.',
          'link',
        );
      }
      try {
        text = await readFile(real, 'utf8');
      } catch {
        throw new CliError(`${item.name} lists ${path}, which cannot be read.`);
      }
      const declared = typeof entry === 'string' ? undefined : entry.framework;
      sources.push({ item, path, framework: frameworkOf(path, declared), text });
    }
  }
  for (const name of options.docs?.keys() ?? []) {
    if (!names.has(name)) warnings.push(`There are docs for ${name}, which is not an item.`);
  }
  const paths = new Set(owner.keys());
  const codePaths = new Set([...paths].filter((path) => CODE.test(path)));

  // Crumza's own items, for registries that build on them: their names, and which item has each file.
  let bundled: { names: Set<string>; owners: Map<string, Item> } | undefined;
  const loadBundled = async (): Promise<{ names: Set<string>; owners: Map<string, Item> }> => {
    if (!bundled) {
      const registries = new Registries({ root: sourceDir, bundled: options.bundled });
      const catalog = await registries.catalog();
      bundled = { names: new Set(catalog.items.map((entry) => entry.name)), owners: new Map() };
      for (const entry of catalog.items) {
        const item = await registries.item({ kind: 'name', namespace: BUILTIN, name: entry.name });
        for (const file of item.files) bundled.owners.set(file.path.replace(CODE, ''), item);
      }
    }
    return bundled;
  };
  const bundledOwner = async (path: string): Promise<Item | undefined> =>
    own ? undefined : (await loadBundled()).owners.get(path.replace(CODE, ''));

  const dependencyKey = (name: string): string => (own ? name : `${namespace}/${name}`);
  const inferred = new Map<string, Set<string>>(all.map((item) => [item.name, new Set<string>()]));
  for (const file of sources.filter((source) => CODE.test(source.path))) {
    for (const { specifier, target } of relativeImports(file, paths)) {
      const targetOwner = target ? owner.get(target) : undefined;
      if (!targetOwner) {
        const crumza = target ? await bundledOwner(target) : undefined;
        if (!crumza) throw new CliError(`${file.path} imports ${specifier}, which no item has.`);
        inferred.get(file.item.name)?.add(crumza.name);
        continue;
      }
      const targetFramework = sources.find((s) => s.path === target)?.framework;
      if (targetFramework && targetFramework !== file.framework) {
        throw new CliError(
          `${file.path} imports ${specifier}, which only ${targetFramework} projects get: ` +
            `the file would break in ${file.framework ?? 'every other'} project.`,
        );
      }
      if (targetOwner !== file.item) {
        if (!own && !namespace) {
          throw new CliError(`${file.item.name} imports from ${targetOwner.name}: set "namespace" in registry.json.`);
        }
        inferred.get(file.item.name)?.add(dependencyKey(targetOwner.name));
      }
    }
    for (const match of file.text.matchAll(IMPORT)) {
      const specifier = match[3] ?? '';
      if (specifier.startsWith('.') || specifier.startsWith('node:')) continue;
      const name = packageName(specifier);
      const declared = (file.item.dependencies ?? []).map(dependencyName);
      if (!PROVIDED.has(name) && !declared.includes(name)) {
        throw new CliError(`${file.path} imports ${name}: list it in ${file.item.name}'s "dependencies".`);
      }
    }
  }

  // A bare dependency is one of Crumza's own items: in Crumza's registry, an item of this manifest.
  for (const item of all) {
    for (const dep of item.registryDependencies ?? []) {
      if (dep.startsWith('@')) continue;
      const exists = own ? names.has(dep) : (await loadBundled()).names.has(dep);
      if (!exists) throw new CliError(`${item.name} needs ${dep}, which is not a Crumza item.`);
    }
  }

  // TypeScript keeps extensionless imports; the twins get .js and .jsx.
  const tsText = new Map(
    sources.map((s) => [s.path, CODE.test(s.path) ? rewrite(s.text, s.path, codePaths, 'ts') : s.text]),
  );
  let twins = new Map<string, string>();
  if (codePaths.size > 0) {
    const tsc = options.tsc ?? findTypeScript(dirname(manifestPath));
    if (tsc) {
      // Emitted from the sources as written, whose imports still say .ts or .tsx, then mapped to .js and .jsx.
      const original = new Map(sources.map((s) => [s.path, s.text]));
      const emitted = emitTwins(
        new Map([...codePaths].map((path) => [path, original.get(path) ?? ''])),
        tsc,
        options.format,
      );
      twins = new Map([...emitted].map(([path, text]) => [path, rewrite(text, path, codePaths, 'js')]));
    } else {
      warnings.push('No TypeScript compiler found, so projects without TypeScript will get TypeScript files.');
    }
  }

  const aliases =
    options.aliases === undefined ? undefined : checkAliases(options.aliases, names, 'The aliases for the catalog');

  const earlier = await earlierBuild(out);
  await mkdir(join(out, 'items'), { recursive: true });
  const written = new Set<string>();
  const entries: CatalogEntry[] = [];
  for (const manifestItem of all) {
    const deps = [
      ...new Set([...(manifestItem.registryDependencies ?? []), ...(inferred.get(manifestItem.name) ?? [])]),
    ]
      .filter((dep) => dep !== dependencyKey(manifestItem.name))
      .sort();
    const files: ItemFile[] = sources
      .filter((s) => s.item === manifestItem)
      .map((s) => {
        const file: { -readonly [K in keyof ItemFile]?: ItemFile[K] } = {
          path: s.path,
          content: tsText.get(s.path) ?? s.text,
        };
        if (s.framework) file.framework = s.framework;
        const js = twins.get(s.path);
        if (js !== undefined) file.js = js;
        return file as ItemFile;
      });
    const { files: _files, docs: listed, registryDependencies: _deps, ...meta } = manifestItem;
    const docs = options.docs?.get(manifestItem.name) ?? listed;
    if (manifestItem.type === 'guide' && !docs?.trim())
      throw new CliError(`The guide ${manifestItem.name} has no docs.`);
    const item: Item = {
      ...meta,
      ...(deps.length > 0 ? { registryDependencies: deps } : {}),
      files,
      ...(docs === undefined ? {} : { docs }),
    };
    await writeInside(
      join(out, 'items'),
      `${item.name}.json`,
      `${JSON.stringify({ $schema: ITEM_SCHEMA_URL, ...item }, null, 2)}\n`,
    );
    written.add(`${item.name}.json`);
    const { files: _f, docs: _d, ...entry } = item;
    entries.push({
      ...entry,
      // A guide has no files and serves every framework.
      frameworks:
        item.type === 'guide'
          ? FRAMEWORKS
          : FRAMEWORKS.filter((f) => files.some((file) => !file.framework || file.framework === f)),
    });
  }
  // Items gone from the manifest go from the registry; only files an earlier build wrote are here to delete.
  for (const name of earlier) if (!written.has(name)) await removeInside(join(out, 'items'), name);
  const catalog: Catalog = {
    name: manifest.name,
    ...(manifest.version === undefined ? {} : { version: manifest.version }),
    ...(manifest.homepage === undefined ? {} : { homepage: manifest.homepage }),
    items: entries,
    ...(aliases === undefined ? {} : { aliases }),
  };
  await writeInside(out, 'index.json', `${JSON.stringify(catalog, null, 2)}\n`);
  return { items: entries.length, files: sources.length, warnings };
}
