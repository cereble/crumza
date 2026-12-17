import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, posix as posixPath, resolve } from 'node:path';
import { BUILTIN, Registries } from './registry.ts';
import {
  type Catalog,
  type CatalogEntry,
  FRAMEWORKS,
  type Framework,
  type Item,
  type ItemFile,
  type Manifest,
  type ManifestItem,
  parseManifest,
} from './schema.ts';
import { CliError } from './ui.ts';

export const ITEM_SCHEMA_URL = 'https://unpkg.com/crumza/schema/item.json';

export interface BuildOptions {
  /** The source manifest, registry.json. */
  readonly manifest: string;
  /** Where index.json and items/ go. */
  readonly out: string;
  /** The TypeScript compiler that writes the JavaScript twins; looked up in node_modules/.bin when left out. */
  readonly tsc?: string | undefined;
  /** Formats the twins in place, given the folder that holds them. */
  readonly format?: ((dir: string) => void) | undefined;
  /** The bundled Crumza registry, for items that build on Crumza's own. */
  readonly bundled?: string | undefined;
  /** Docs in Markdown by item name, written into each item's `docs` in place of the manifest's. */
  readonly docs?: ReadonlyMap<string, string> | undefined;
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
      execFileSync(tsc, ['-p', join(work, 'tsconfig.json')], { stdio: 'pipe' });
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

/** Builds a registry from its source manifest: index.json for listing, and one JSON file per item. */
export async function buildRegistry(options: BuildOptions): Promise<BuildResult> {
  const manifestPath = resolve(options.manifest);
  let json: unknown;
  try {
    json = JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch {
    throw new CliError(`Cannot read ${manifestPath} as JSON.`);
  }
  const manifest: Manifest = parseManifest(json, 'registry.json');
  const own = manifest.name === 'crumza';
  const namespace = own ? BUILTIN : manifest.namespace;
  const sourceDir = resolve(dirname(manifestPath), manifest.dir ?? '.');
  const warnings: string[] = [];

  const names = new Set<string>();
  const owner = new Map<string, ManifestItem>();
  const sources: Source[] = [];
  for (const item of manifest.items) {
    if (names.has(item.name)) throw new CliError(`Two items are named ${item.name}.`);
    names.add(item.name);
    for (const entry of item.files) {
      const path = typeof entry === 'string' ? entry : entry.path;
      if (owner.has(path)) throw new CliError(`${path} is in both ${owner.get(path)?.name} and ${item.name}.`);
      owner.set(path, item);
      let text: string;
      try {
        text = await readFile(join(sourceDir, path), 'utf8');
      } catch {
        throw new CliError(`${item.name} lists ${path}, which is not in ${sourceDir}.`);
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
      const registries = new Registries({ root: sourceDir, env: {}, bundled: options.bundled });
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
  const inferred = new Map<string, Set<string>>(manifest.items.map((item) => [item.name, new Set<string>()]));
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
  for (const item of manifest.items) {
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
    const tsc = options.tsc ?? findBin('tsc', sourceDir);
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

  const out = resolve(options.out);
  await rm(join(out, 'items'), { recursive: true, force: true });
  await mkdir(join(out, 'items'), { recursive: true });
  const entries: CatalogEntry[] = [];
  for (const manifestItem of manifest.items) {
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
    const { files: _files, docs: written, registryDependencies: _deps, ...meta } = manifestItem;
    const docs = options.docs?.get(manifestItem.name) ?? written;
    const item: Item = {
      ...meta,
      ...(deps.length > 0 ? { registryDependencies: deps } : {}),
      files,
      ...(docs === undefined ? {} : { docs }),
    };
    await writeFile(
      join(out, 'items', `${item.name}.json`),
      `${JSON.stringify({ $schema: ITEM_SCHEMA_URL, ...item }, null, 2)}\n`,
    );
    const { files: _f, docs: _d, ...entry } = item;
    entries.push({
      ...entry,
      frameworks: FRAMEWORKS.filter((f) => files.some((file) => !file.framework || file.framework === f)),
    });
  }
  const catalog: Catalog = {
    name: manifest.name,
    ...(manifest.version === undefined ? {} : { version: manifest.version }),
    ...(manifest.homepage === undefined ? {} : { homepage: manifest.homepage }),
    items: entries,
  };
  await writeFile(join(out, 'index.json'), `${JSON.stringify(catalog, null, 2)}\n`);
  return { items: entries.length, files: sources.length, warnings };
}
