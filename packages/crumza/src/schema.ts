// The shapes the CLI reads: the project's crumza.json, a registry's catalog and its items, and a registry's source
// manifest. Every reader checks its input by hand and says what is wrong in plain words.

export type Framework = 'react' | 'html';
export const FRAMEWORKS: readonly Framework[] = ['react', 'html'];

/** core: the tokens and base every component needs. lib: shared code. icons: an icon set. guide: docs, no files. */
export type ItemType = 'core' | 'lib' | 'component' | 'block' | 'icons' | 'guide';
export const ITEM_TYPES: readonly ItemType[] = ['core', 'lib', 'component', 'block', 'icons', 'guide'];

export interface ItemFile {
  /** Where the file goes, inside the project's crumza folder, for example `components/button.tsx`. */
  readonly path: string;
  /** Installed only in projects on this framework; without it, in every project. */
  readonly framework?: Framework;
  readonly content: string;
  /** The JavaScript twin of a `.ts` or `.tsx` file, for projects without TypeScript. */
  readonly js?: string;
}

export interface Item {
  readonly name: string;
  readonly type: ItemType;
  readonly title?: string;
  readonly description?: string;
  readonly categories?: readonly string[];
  /** Other items this one needs. A bare name is a Crumza item; `@namespace/name` is from that registry. */
  readonly registryDependencies?: readonly string[];
  /** npm packages the item's code imports, besides React. */
  readonly dependencies?: readonly string[];
  readonly files: readonly ItemFile[];
  /** How to use the item, in Markdown: what it is for, its props and keys, an example. `crumza view` prints it first. */
  readonly docs?: string;
}

export type CatalogEntry = Omit<Item, 'files' | 'docs'> & { readonly frameworks: readonly Framework[] };

export interface Catalog {
  readonly name: string;
  readonly version?: string;
  readonly homepage?: string;
  readonly items: readonly CatalogEntry[];
  /** Other names for items, such as docs page slugs: `text-field` for `field`, `theming` for `guide-theming`. */
  readonly aliases?: Readonly<Record<string, string>>;
}

/**
 * A registry's address: a URL with `{name}`, or one with headers and query values. `${VAR}` fills header and query
 * values only, from the project's .env files or shell variables that start with CRUMZA_.
 */
export type RegistryConfig =
  | string
  | {
      readonly url: string;
      readonly headers?: Readonly<Record<string, string>>;
      readonly params?: Readonly<Record<string, string>>;
    };

export interface Config {
  readonly $schema?: string;
  readonly framework: Framework;
  readonly typescript: boolean;
  /** The folder Crumza lives in, relative to the project root. */
  readonly dir: string;
  readonly registries?: Readonly<Record<string, RegistryConfig>>;
}

/** One file in a source manifest: a path, or a path with its framework. `.tsx` files are React's. */
export type ManifestFile = string | { readonly path: string; readonly framework?: Framework };

export type ManifestItem = Omit<Item, 'files'> & { readonly files: readonly ManifestFile[] };

export interface Manifest {
  readonly $schema?: string;
  readonly name: string;
  /** The namespace projects add this registry under, such as `@acme`; written into dependencies between its items. */
  readonly namespace?: string;
  readonly version?: string;
  readonly homepage?: string;
  /** The folder the file paths start from, relative to the manifest. */
  readonly dir?: string;
  readonly items: readonly ManifestItem[];
}

/** The extensions an item's files may have: every file Crumza ships, and the twins it writes for JavaScript. */
export const EXTENSIONS: readonly string[] = ['css', 'ts', 'tsx', 'js', 'jsx', 'svg'];

export class SchemaError extends Error {
  override name = 'SchemaError';
}

export const NAME: RegExp = /^[a-z0-9][a-z0-9-]*$/;
export const NAMESPACE: RegExp = /^@[a-z0-9][a-z0-9-]*$/;

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const fail = (where: string, what: string): never => {
  throw new SchemaError(`${where}: ${what}`);
};

const objectAt = (value: unknown, where: string): Json => (isObject(value) ? value : fail(where, 'expected an object'));

const stringAt = (value: unknown, where: string): string =>
  typeof value === 'string' ? value : fail(where, 'expected text');

const optionalString = (value: unknown, where: string): string | undefined =>
  value === undefined ? undefined : stringAt(value, where);

const stringsAt = (value: unknown, where: string): readonly string[] | undefined => {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return fail(where, 'expected a list of text');
  return value.map((entry, i) => stringAt(entry, `${where}[${i}]`));
};

const recordAt = (value: unknown, where: string): Readonly<Record<string, string>> | undefined => {
  if (value === undefined) return undefined;
  const object = objectAt(value, where);
  for (const [key, entry] of Object.entries(object)) stringAt(entry, `${where}[${quoted(key)}]`);
  return object as Record<string, string>;
};

const oneOf = <T extends string>(value: unknown, allowed: readonly T[], where: string): T =>
  allowed.includes(value as T) ? (value as T) : fail(where, `expected one of ${allowed.join(', ')}`);

/** Text shown inside a message, quoted, with control and direction characters written as escapes. */
export const quoted = (text: string): string =>
  JSON.stringify(text).replace(
    /[\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069]/g,
    (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`,
  );

// One segment of an item's path: lowercase, so no two paths can name one file on a disk that ignores case.
const SEGMENT = /^[a-z0-9][a-z0-9._-]*$/;
// Names Windows keeps for devices, whatever the extension.
const DEVICE = /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/;

/**
 * A path inside the crumza folder: relative, lowercase segments of letters, digits, dots, dashes and underscores,
 * ending in an extension Crumza writes. Config files (`vite.config.js`) are refused: tools run them.
 */
export function safePath(path: string, where: string): string {
  const parts = path.split('/');
  if (path.length > 200 || !parts.every((part) => SEGMENT.test(part) && !DEVICE.test(part))) {
    fail(where, `${quoted(path)} must be lowercase letters, digits, dots, dashes and underscores, in folders`);
  }
  const ext = /\.([a-z]+)$/.exec(path)?.[1];
  if (!ext || !EXTENSIONS.includes(ext)) {
    fail(where, `${quoted(path)} must end in .${EXTENSIONS.join(', .')}`);
  }
  if (parts.some((part) => /\.config\./.test(part)))
    fail(where, `${quoted(path)} is a config file, which Crumza never writes`);
  return path;
}

// One segment of a folder in a project: any case, no control characters, nothing a shell or Windows reads specially.
const FOLDER = /^[A-Za-z0-9_@+-](?:[A-Za-z0-9 ._@+-]*[A-Za-z0-9_@+-])?$/;

/** A folder inside the project, relative to its root: never the root itself (`.`), never above it. */
export function safeDir(dir: string, where: string): string {
  if (dir === '.' || dir === '') fail(where, 'Crumza needs a folder of its own, such as "src/crumza"');
  if (dir.length > 200 || !dir.split('/').every((part) => FOLDER.test(part) && !DEVICE.test(part.toLowerCase()))) {
    fail(where, `${quoted(dir)} must be a folder inside the project, such as "src/crumza"`);
  }
  return dir;
}

/**
 * A dependency between items: a bare name (a Crumza item) or `@namespace/name`. Never a URL or a path, so an item
 * from one place cannot make the CLI read files on this computer or reach another site.
 */
export const DEPENDENCY: RegExp = /^(@[a-z0-9][a-z0-9-]*\/)?[a-z0-9][a-z0-9-]*$/;

export const dependencyError = (dep: string): string => `${quoted(dep)} must be a name or @namespace/name`;

/**
 * An npm package an item's code imports: a name or @scope/name, with an optional version or tag, and nothing else.
 * The CLI prints these inside an install command, so no space, no shell character and no control character.
 */
export const NPM_SPEC: RegExp = /^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(@[A-Za-z0-9._^~+-]+)?$/;

// Shared by items, catalog entries and manifest items.
function common(json: Json, where: string): Omit<Item, 'files' | 'docs'> {
  const name = stringAt(json.name, `${where}.name`);
  if (!NAME.test(name)) fail(`${where}.name`, `${quoted(name)} must be lowercase letters, digits and dashes`);
  const deps = stringsAt(json.registryDependencies, `${where}.registryDependencies`);
  for (const dep of deps ?? []) {
    if (!DEPENDENCY.test(dep)) fail(`${where}.registryDependencies`, dependencyError(dep));
  }
  const item: { -readonly [K in keyof Item]?: Item[K] } = {
    name,
    type: oneOf(json.type, ITEM_TYPES, `${where}.type`),
  };
  const title = optionalString(json.title, `${where}.title`);
  const description = optionalString(json.description, `${where}.description`);
  const categories = stringsAt(json.categories, `${where}.categories`);
  const dependencies = stringsAt(json.dependencies, `${where}.dependencies`);
  for (const dep of dependencies ?? []) {
    if (dep.length > 214 || !NPM_SPEC.test(dep)) {
      fail(`${where}.dependencies`, `${quoted(dep)} must be an npm package, such as "motion" or "@scope/name@^1.2.0"`);
    }
  }
  if (title !== undefined) item.title = title;
  if (description !== undefined) item.description = description;
  if (categories) item.categories = categories;
  if (deps) item.registryDependencies = deps;
  if (dependencies) item.dependencies = dependencies;
  return item as Omit<Item, 'files' | 'docs'>;
}

/** A guide is docs alone: `add` writes nothing for it, so it may hold no files, and must hold the docs. */
function guideFiles(json: Json, where: string): unknown[] {
  const docs = json.docs;
  if (typeof docs !== 'string' || docs.trim() === '') fail(`${where}.docs`, 'a guide needs its docs');
  if (json.files !== undefined && (!Array.isArray(json.files) || json.files.length > 0)) {
    fail(`${where}.files`, 'a guide holds docs only, no files');
  }
  return [];
}

export function parseItem(value: unknown, source: string): Item {
  const json = objectAt(value, source);
  const files = json.type === 'guide' ? guideFiles(json, source) : json.files;
  if (!Array.isArray(files)) fail(`${source}.files`, 'expected a list of files');
  const parsed = (files as unknown[]).map((entry, i): ItemFile => {
    const where = `${source}.files[${i}]`;
    const file = objectAt(entry, where);
    const out: { -readonly [K in keyof ItemFile]?: ItemFile[K] } = {
      path: safePath(stringAt(file.path, `${where}.path`), `${where}.path`),
      content: stringAt(file.content, `${where}.content`),
    };
    if (file.framework !== undefined) out.framework = oneOf(file.framework, FRAMEWORKS, `${where}.framework`);
    const js = optionalString(file.js, `${where}.js`);
    if (js !== undefined) out.js = js;
    return out as ItemFile;
  });
  const docs = optionalString(json.docs, `${source}.docs`);
  return { ...common(json, source), files: parsed, ...(docs === undefined ? {} : { docs }) };
}

export function parseCatalog(value: unknown, source: string): Catalog {
  const json = objectAt(value, source);
  if (!Array.isArray(json.items)) fail(`${source}.items`, 'expected a list of items');
  const items = (json.items as unknown[]).map((entry, i): CatalogEntry => {
    const where = `${source}.items[${i}]`;
    const object = objectAt(entry, where);
    const frameworks = stringsAt(object.frameworks, `${where}.frameworks`) ?? FRAMEWORKS;
    return {
      ...common(object, where),
      frameworks: frameworks.map((f, j) => oneOf(f, FRAMEWORKS, `${where}.frameworks[${j}]`)),
    };
  });
  const catalog: { -readonly [K in keyof Catalog]?: Catalog[K] } = {
    name: stringAt(json.name, `${source}.name`),
    items,
  };
  const version = optionalString(json.version, `${source}.version`);
  const homepage = optionalString(json.homepage, `${source}.homepage`);
  if (version !== undefined) catalog.version = version;
  if (homepage !== undefined) catalog.homepage = homepage;
  const aliases = recordAt(json.aliases, `${source}.aliases`);
  if (aliases) catalog.aliases = checkAliases(aliases, new Set(items.map((item) => item.name)), `${source}.aliases`);
  return catalog as Catalog;
}

/** Each alias is a name no item has, for an item the catalog has. */
export function checkAliases(
  aliases: Readonly<Record<string, string>>,
  names: ReadonlySet<string>,
  where: string,
): Readonly<Record<string, string>> {
  for (const [alias, name] of Object.entries(aliases)) {
    if (!NAME.test(alias)) fail(where, `${quoted(alias)} must be lowercase letters, digits and dashes`);
    if (names.has(alias)) fail(where, `${quoted(alias)} is an item's own name`);
    if (!names.has(name)) fail(where, `${quoted(alias)} stands for ${quoted(name)}, which is not an item`);
  }
  return aliases;
}

function parseRegistryConfig(value: unknown, where: string): RegistryConfig {
  const hasName = (url: string): string =>
    url.includes('{name}') ? url : fail(where, `the URL "${url}" must contain {name}`);
  if (typeof value === 'string') return hasName(value);
  const json = objectAt(value, where);
  const out: { url: string; headers?: Readonly<Record<string, string>>; params?: Readonly<Record<string, string>> } = {
    url: hasName(stringAt(json.url, `${where}.url`)),
  };
  const headers = recordAt(json.headers, `${where}.headers`);
  const params = recordAt(json.params, `${where}.params`);
  if (headers) out.headers = headers;
  if (params) out.params = params;
  return out;
}

export function parseConfig(value: unknown, source: string): Config {
  const json = objectAt(value, source);
  const known = new Set(['$schema', 'framework', 'typescript', 'dir', 'registries']);
  for (const key of Object.keys(json)) if (!known.has(key)) fail(source, `unknown setting ${quoted(key)}`);
  if (typeof json.typescript !== 'boolean') fail(`${source}.typescript`, 'expected true or false');
  const dir = safeDir(stringAt(json.dir, `${source}.dir`), `${source}.dir`);
  const config: { -readonly [K in keyof Config]?: Config[K] } = {
    framework: oneOf(json.framework, FRAMEWORKS, `${source}.framework`),
    typescript: json.typescript as boolean,
    dir,
  };
  const schema = optionalString(json.$schema, `${source}.$schema`);
  if (schema !== undefined) config.$schema = schema;
  if (json.registries !== undefined) {
    const registries: Record<string, RegistryConfig> = {};
    for (const [name, entry] of Object.entries(objectAt(json.registries, `${source}.registries`))) {
      if (!NAMESPACE.test(name)) fail(`${source}.registries`, `${quoted(name)} must look like @name`);
      registries[name] = parseRegistryConfig(entry, `${source}.registries.${name}`);
    }
    config.registries = registries;
  }
  return config as Config;
}

export function parseManifest(value: unknown, source: string): Manifest {
  const json = objectAt(value, source);
  if (!Array.isArray(json.items)) fail(`${source}.items`, 'expected a list of items');
  const items = (json.items as unknown[]).map((entry, i): ManifestItem => {
    const where = `${source}.items[${i}]`;
    const object = objectAt(entry, where);
    // A guide's docs may come from the build's docs rather than the manifest, so only its files are checked here.
    const listed = object.type === 'guide' && object.files === undefined ? [] : object.files;
    if (!Array.isArray(listed)) fail(`${where}.files`, 'expected a list of files');
    if (object.type === 'guide' && (listed as unknown[]).length > 0) {
      fail(`${where}.files`, 'a guide holds docs only, no files');
    }
    const files = (listed as unknown[]).map((file, j): ManifestFile => {
      const at = `${where}.files[${j}]`;
      if (typeof file === 'string') return safePath(file, at);
      const f = objectAt(file, at);
      const path = safePath(stringAt(f.path, `${at}.path`), `${at}.path`);
      return f.framework === undefined
        ? { path }
        : { path, framework: oneOf(f.framework, FRAMEWORKS, `${at}.framework`) };
    });
    const docs = optionalString(object.docs, `${where}.docs`);
    return { ...common(object, where), files, ...(docs === undefined ? {} : { docs }) };
  });
  const manifest: { -readonly [K in keyof Manifest]?: Manifest[K] } = {
    name: stringAt(json.name, `${source}.name`),
    items,
  };
  const namespace = optionalString(json.namespace, `${source}.namespace`);
  if (namespace !== undefined && !NAMESPACE.test(namespace)) fail(`${source}.namespace`, 'expected @name');
  const version = optionalString(json.version, `${source}.version`);
  const homepage = optionalString(json.homepage, `${source}.homepage`);
  const dir = optionalString(json.dir, `${source}.dir`);
  if (dir !== undefined && dir !== '.') safeDir(dir, `${source}.dir`);
  if (namespace !== undefined) manifest.namespace = namespace;
  if (version !== undefined) manifest.version = version;
  if (homepage !== undefined) manifest.homepage = homepage;
  if (dir !== undefined) manifest.dir = dir;
  return manifest as Manifest;
}
