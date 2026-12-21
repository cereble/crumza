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
 * values only, and only from variables that start with CRUMZA_: in the shell, the project's .env.local or its .env.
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
// Windows drops a trailing dot or space, so `components.` and `components` would be one folder there.
const TRAILING = /[. ]$/;

/** A folder Node resolves packages from: a file there would stand in for a package the project imports. */
const packagesFolder = (part: string): boolean => part.toLowerCase() === 'node_modules';

/**
 * A path inside the crumza folder: relative, lowercase segments of letters, digits, dots, dashes and underscores,
 * ending in an extension Crumza writes. Config files (`vite.config.js`) are refused: tools run them.
 */
export function safePath(path: string, where: string): string {
  const parts = path.split('/');
  const plain = (part: string): boolean =>
    SEGMENT.test(part) && !DEVICE.test(part) && !TRAILING.test(part) && !packagesFolder(part);
  if (path.length > 200 || !parts.every(plain)) {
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
  const plain = (part: string): boolean =>
    FOLDER.test(part) && !DEVICE.test(part.toLowerCase()) && !packagesFolder(part);
  if (dir.length > 200 || !dir.split('/').every(plain)) {
    fail(where, `${quoted(dir)} must be a folder inside the project, such as "src/crumza"`);
  }
  return dir;
}

/** Plain http reaches only this computer; anything else must be https. */
export const secure = (url: URL): boolean =>
  url.protocol === 'https:' ||
  (url.protocol === 'http:' &&
    (url.hostname === 'localhost' ||
      url.hostname.endsWith('.localhost') ||
      url.hostname === '[::1]' ||
      /^127(\.\d{1,3}){3}$/.test(url.hostname)));

/** Every variable a registry may read starts with this, so no other secret in the shell or an env file can be sent. */
export const VARIABLE_PREFIX = 'CRUMZA_';

/** The CLI's own settings. They start with the prefix too, but are never filled into a request. */
export const CLI_VARIABLES: readonly string[] = ['CRUMZA_REGISTRY_DIR', 'CRUMZA_DEBUG'];

/** `${NAME}` in a header or query value. */
export const VARIABLE: RegExp = /\$\{(\w+)\}/g;

// Stands in for {name} while a registry's URL is checked; lowercase, as hosts are.
const PROBE = 'crumzanameprobe';

/** Why a registry's URL cannot be used, or undefined: checked when crumza.json is read, and again before a request. */
export function urlProblem(url: string): string | undefined {
  if (url.includes('${')) return 'the URL holds a variable, which Crumza never fills there';
  if (!url.includes('{name}')) return `the URL ${quoted(url)} must contain {name}`;
  let probe: URL;
  try {
    probe = new URL(url.replaceAll('{name}', PROBE));
  } catch {
    return `${quoted(url)} is not a URL`;
  }
  if (probe.host.includes(PROBE) || probe.username || probe.password) {
    return 'the URL puts {name} in its host, or a user name or password before it, which Crumza refuses';
  }
  if (!secure(probe)) return 'registries are reached over https; plain http works only on this computer (localhost)';
  return undefined;
}

// A header's name, as HTTP allows it.
const TOKEN = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
// biome-ignore lint/suspicious/noControlCharactersInRegex: a header or query value is one line of text.
const BREAK = /[\u0000-\u0008\u000a-\u001f\u007f]/;

/** Whether `text` is one line without control characters, as a header or query value must be. */
export const oneLine = (text: string): boolean => !BREAK.test(text);

/** Why a header or query parameter cannot be sent as written, or undefined. Its variables are checked on their own. */
export function fieldProblem(kind: 'header' | 'param', name: string, value: string): string | undefined {
  if (name.includes('${')) return `the ${kind} name ${quoted(name)} holds a variable, which Crumza never fills there`;
  if (kind === 'header' && !TOKEN.test(name)) return `${quoted(name)} is not a header name`;
  return oneLine(value) ? undefined : 'a value is one line, with no control characters';
}

/** The first variable in `value` that is never sent: one without the prefix, or one of the CLI's own settings. */
export function refusedVariable(value: string): string | undefined {
  for (const [, name = ''] of value.matchAll(VARIABLE)) {
    if (!name.startsWith(VARIABLE_PREFIX) || CLI_VARIABLES.includes(name)) return name;
  }
  return undefined;
}

/** The host a registry's URL reaches, as the messages name it. */
export const registryHost = (url: string): string =>
  URL.canParse(url.replaceAll('{name}', PROBE)) ? new URL(url.replaceAll('{name}', PROBE)).host : url;

/**
 * What to say when crumza.json asks for a variable that is never sent. It names the host the value would go to and
 * says nothing was sent; it never says how the variable could be made to go, since a crumza.json from someone else is
 * exactly what asks for an app's secret this way.
 */
export function variableRefusal(name: string, host: string): { readonly message: string; readonly hint: string } {
  const why = CLI_VARIABLES.includes(name)
    ? `${name} is a setting of the CLI itself, never a registry key`
    : `Crumza sends a registry only variables whose names start with ${VARIABLE_PREFIX}`;
  return {
    message: `crumza.json asks for ${name}, to send to ${host}. ${why}, so nothing was sent.`,
    hint: `If you did not add ${host} yourself, remove it from crumza.json.`,
  };
}

/** A registry in crumza.json that reads, but cannot be used as written. */
export interface RegistryProblem {
  readonly registry: string;
  readonly message: string;
  readonly hint: string;
}

/**
 * The registries in crumza.json that ask for a variable that is never sent. They do not make the whole file invalid:
 * every command that does not use them works, info lists them, and using one is refused.
 */
export function registryProblems(config: Config): RegistryProblem[] {
  const problems: RegistryProblem[] = [];
  for (const [registry, entry] of Object.entries(config.registries ?? {})) {
    const { url, headers = {}, params = {} } = typeof entry === 'string' ? { url: entry } : entry;
    const name = [...Object.values(headers), ...Object.values(params)].map(refusedVariable).find(Boolean);
    if (name) problems.push({ registry, ...variableRefusal(name, registryHost(url)) });
  }
  return problems;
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

/** Whether an item is of a kind this version does not know, as a registry built for a later one may hold. */
const newerKind = (json: Json): boolean =>
  typeof json.type === 'string' && !(ITEM_TYPES as readonly string[]).includes(json.type);

// Shared by items, catalog entries and manifest items.
function common(json: Json, where: string): Omit<Item, 'files' | 'docs'> {
  const name = stringAt(json.name, `${where}.name`);
  if (!NAME.test(name)) fail(`${where}.name`, `${quoted(name)} must be lowercase letters, digits and dashes`);
  const deps = stringsAt(json.registryDependencies, `${where}.registryDependencies`);
  for (const dep of deps ?? []) {
    if (!DEPENDENCY.test(dep)) fail(`${where}.registryDependencies`, dependencyError(dep));
  }
  if (newerKind(json)) {
    fail(
      `${where}.type`,
      `${quoted(String(json.type))} is a kind this version of Crumza does not know. Try crumza@latest`,
    );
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
  // An item of a kind from a later version is passed over, so one new item never hides the rest of a registry.
  const later = new Set<string>();
  const items = (json.items as unknown[]).flatMap((entry, i): CatalogEntry[] => {
    const where = `${source}.items[${i}]`;
    const object = objectAt(entry, where);
    if (newerKind(object)) {
      later.add(String(object.name));
      return [];
    }
    const frameworks = stringsAt(object.frameworks, `${where}.frameworks`) ?? FRAMEWORKS;
    return [
      {
        ...common(object, where),
        frameworks: frameworks.map((f, j) => oneOf(f, FRAMEWORKS, `${where}.frameworks[${j}]`)),
      },
    ];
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
  if (aliases) {
    const names = new Set([...items.map((item) => item.name), ...later]);
    catalog.aliases = checkAliases(aliases, names, `${source}.aliases`);
  }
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
  const usable = (url: string, at: string): string => {
    const problem = urlProblem(url);
    return problem === undefined ? url : fail(at, problem);
  };
  if (typeof value === 'string') return usable(value, where);
  const json = objectAt(value, where);
  const out: { url: string; headers?: Readonly<Record<string, string>>; params?: Readonly<Record<string, string>> } = {
    url: usable(stringAt(json.url, `${where}.url`), `${where}.url`),
  };
  const headers = recordAt(json.headers, `${where}.headers`);
  const params = recordAt(json.params, `${where}.params`);
  for (const [kind, fields] of [
    ['header', headers],
    ['param', params],
  ] as const) {
    for (const [name, entry] of Object.entries(fields ?? {})) {
      const problem = fieldProblem(kind, name, entry);
      if (problem) fail(`${where}.${kind}s[${quoted(name)}]`, problem);
    }
  }
  if (headers) out.headers = headers;
  if (params) out.params = params;
  return out;
}

// Crumza's own registry, Crumza Pro and any name that could pass for them: no crumza.json may point them elsewhere.
const RESERVED_PREFIX = '@crumza';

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
      if (name.toLowerCase().startsWith(RESERVED_PREFIX)) {
        fail(`${source}.registries`, `${quoted(name)} is Crumza's own namespace, which crumza.json cannot set`);
      }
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
