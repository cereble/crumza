// The shapes the CLI reads: the project's crumza.json, a registry's catalog and its items, and a registry's source
// manifest. Every reader checks its input by hand and says what is wrong in plain words.

export type Framework = 'react' | 'html';
export const FRAMEWORKS: readonly Framework[] = ['react', 'html'];

/** core: the tokens and base every component needs. lib: shared code. icons: an icon set. */
export type ItemType = 'core' | 'lib' | 'component' | 'block' | 'icons';
export const ITEM_TYPES: readonly ItemType[] = ['core', 'lib', 'component', 'block', 'icons'];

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
}

/** A registry's address: a URL with `{name}`, or one with headers and query values. `${VAR}` reads the environment. */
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
  for (const [key, entry] of Object.entries(object)) stringAt(entry, `${where}.${key}`);
  return object as Record<string, string>;
};

const oneOf = <T extends string>(value: unknown, allowed: readonly T[], where: string): T =>
  allowed.includes(value as T) ? (value as T) : fail(where, `expected one of ${allowed.join(', ')}`);

/** A path inside the crumza folder: relative, forward slashes, no `..`, nothing hidden. */
export function safePath(path: string, where: string): string {
  const bad =
    path === '' ||
    path.startsWith('/') ||
    path.includes('\\') ||
    path.includes('\0') ||
    /^[a-z]:/i.test(path) ||
    path.split('/').some((part) => part === '' || part === '.' || part === '..' || part.startsWith('.'));
  if (bad) fail(where, `"${path}" must be a relative path inside the crumza folder`);
  return path;
}

// Shared by items, catalog entries and manifest items.
function common(json: Json, where: string): Omit<Item, 'files' | 'docs'> {
  const name = stringAt(json.name, `${where}.name`);
  if (!NAME.test(name)) fail(`${where}.name`, `"${name}" must be lowercase letters, digits and dashes`);
  const deps = stringsAt(json.registryDependencies, `${where}.registryDependencies`);
  for (const dep of deps ?? []) {
    const [, namespace, depName] = /^(@[^/]+\/)?(.*)$/.exec(dep) ?? [];
    if ((namespace && !NAMESPACE.test(namespace.slice(0, -1))) || !NAME.test(depName ?? '')) {
      fail(`${where}.registryDependencies`, `"${dep}" must be a name or @namespace/name`);
    }
  }
  const item: { -readonly [K in keyof Item]?: Item[K] } = {
    name,
    type: oneOf(json.type, ITEM_TYPES, `${where}.type`),
  };
  const title = optionalString(json.title, `${where}.title`);
  const description = optionalString(json.description, `${where}.description`);
  const categories = stringsAt(json.categories, `${where}.categories`);
  const dependencies = stringsAt(json.dependencies, `${where}.dependencies`);
  if (title !== undefined) item.title = title;
  if (description !== undefined) item.description = description;
  if (categories) item.categories = categories;
  if (deps) item.registryDependencies = deps;
  if (dependencies) item.dependencies = dependencies;
  return item as Omit<Item, 'files' | 'docs'>;
}

export function parseItem(value: unknown, source: string): Item {
  const json = objectAt(value, source);
  const files = json.files;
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
  return catalog as Catalog;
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
  for (const key of Object.keys(json)) if (!known.has(key)) fail(source, `unknown setting "${key}"`);
  if (typeof json.typescript !== 'boolean') fail(`${source}.typescript`, 'expected true or false');
  const dir = stringAt(json.dir, `${source}.dir`);
  if (dir !== '.') safePath(dir, `${source}.dir`);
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
      if (!NAMESPACE.test(name)) fail(`${source}.registries`, `"${name}" must look like @name`);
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
    if (!Array.isArray(object.files)) fail(`${where}.files`, 'expected a list of files');
    const files = (object.files as unknown[]).map((file, j): ManifestFile => {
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
  if (dir !== undefined && dir !== '.') safePath(dir, `${source}.dir`);
  if (namespace !== undefined) manifest.namespace = namespace;
  if (version !== undefined) manifest.version = version;
  if (homepage !== undefined) manifest.homepage = homepage;
  if (dir !== undefined) manifest.dir = dir;
  return manifest as Manifest;
}
