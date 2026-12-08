import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import {
  type Catalog,
  type Config,
  type Item,
  NAME,
  NAMESPACE,
  parseCatalog,
  parseItem,
  type RegistryConfig,
} from './schema.ts';
import { CliError } from './ui.ts';

/** The free registry, bundled with the CLI. Bare names come from here. */
export const BUILTIN = '@crumza';
/** Crumza Pro: a registry that needs a key. Reserved until it opens. */
export const PRO = '@crumza-pro';

export type Address =
  | { readonly kind: 'name'; readonly namespace: string; readonly name: string }
  | { readonly kind: 'url'; readonly url: string }
  | { readonly kind: 'file'; readonly path: string };

export function parseAddress(input: string): Address {
  if (/^https?:\/\//.test(input)) return { kind: 'url', url: input };
  if (input.endsWith('.json') || /^(\.{1,2}\/|\/|~\/)/.test(input)) return { kind: 'file', path: input };
  const scoped = /^(@[^/]+)\/(.+)$/.exec(input);
  if (scoped?.[1] && scoped[2] && NAMESPACE.test(scoped[1]) && NAME.test(scoped[2])) {
    return { kind: 'name', namespace: scoped[1], name: scoped[2] };
  }
  if (NAME.test(input)) return { kind: 'name', namespace: BUILTIN, name: input };
  throw new CliError(`"${input}" is not an item name, @namespace/name, URL or path to a .json file.`);
}

export const addressKey = (address: Address): string =>
  address.kind === 'name'
    ? `${address.namespace}/${address.name}`
    : address.kind === 'url'
      ? address.url
      : address.path;

/** How an item is shown to people: Crumza's own items by their bare name. */
export const addressLabel = (address: Address): string =>
  address.kind === 'name' && address.namespace === BUILTIN ? address.name : addressKey(address);

/** Variables from `.env.local` and `.env` in the project, under whatever the shell already set. */
export async function projectEnv(root: string): Promise<Readonly<Record<string, string | undefined>>> {
  const env: Record<string, string | undefined> = {};
  for (const file of ['.env', '.env.local']) {
    try {
      Object.assign(env, parseEnv(await readFile(join(root, file), 'utf8')));
    } catch {
      // No such file: nothing to read.
    }
  }
  return { ...env, ...process.env };
}

export interface RegistryOptions {
  /** The project root: relative item paths and env files are read from here. */
  readonly root: string;
  readonly config?: Config | undefined;
  readonly env: Readonly<Record<string, string | undefined>>;
  /** The folder holding the free registry's `index.json` and `items/`. */
  readonly bundled?: string | undefined;
  readonly fetch?: typeof fetch;
}

const defaultBundled = fileURLToPath(new URL('../registry/', import.meta.url));

interface Request {
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
}

/** Reads items and catalogs from the bundled registry, configured namespaces, URLs and files. */
export class Registries {
  readonly #options: RegistryOptions;
  readonly #cache = new Map<string, Promise<unknown>>();

  constructor(options: RegistryOptions) {
    this.#options = options;
  }

  /** CRUMZA_REGISTRY_DIR points the free registry at a local build, for working on the registry itself. */
  get bundled(): string {
    return this.#options.bundled ?? process.env.CRUMZA_REGISTRY_DIR ?? defaultBundled;
  }

  async item(address: Address): Promise<Item> {
    const label = addressLabel(address);
    const json = await this.#json(address, label);
    return parseItem(json, label);
  }

  async catalog(namespace: string = BUILTIN): Promise<Catalog> {
    const json =
      namespace === BUILTIN
        ? await this.#read(join(this.bundled, 'index.json'), namespace)
        : await this.#fetch(this.#request(namespace, 'index'), namespace);
    return parseCatalog(json, namespace);
  }

  #json(address: Address, label: string): Promise<unknown> {
    if (address.kind === 'file') {
      const path = address.path.startsWith('~/') ? join(homedir(), address.path.slice(2)) : address.path;
      return this.#read(isAbsolute(path) ? path : resolve(this.#options.root, path), label);
    }
    if (address.kind === 'url') return this.#fetch({ url: address.url, headers: {} }, label);
    if (address.namespace === BUILTIN) return this.#read(join(this.bundled, 'items', `${address.name}.json`), label);
    return this.#fetch(this.#request(address.namespace, address.name), label);
  }

  #request(namespace: string, name: string): Request {
    const config: RegistryConfig | undefined = this.#options.config?.registries?.[namespace];
    if (!config) {
      if (namespace === PRO) throw new CliError('Crumza Pro is not open yet. The free components are all here.');
      throw new CliError(
        `No registry named ${namespace}. Add it to "registries" in crumza.json, for example ` +
          `"${namespace}": "https://example.com/r/{name}.json".`,
      );
    }
    const { url, headers = {}, params = {} } = typeof config === 'string' ? { url: config } : config;
    const expanded = new URL(this.#expand(url, namespace).replaceAll('{name}', encodeURIComponent(name)));
    for (const [key, value] of Object.entries(params)) {
      const filled = this.#expand(value, namespace, true);
      if (filled) expanded.searchParams.set(key, filled);
    }
    const filledHeaders: Record<string, string> = {};
    for (const [key, value] of Object.entries(headers)) {
      const filled = this.#expand(value, namespace);
      if (filled.trim()) filledHeaders[key] = filled;
    }
    return { url: expanded.toString(), headers: filledHeaders };
  }

  /** Fills `${VAR}` from the environment; a missing variable is an error unless the value is optional. */
  #expand(template: string, namespace: string, optional = false): string {
    return template.replace(/\$\{(\w+)\}/g, (_, name: string) => {
      const value = this.#options.env[name];
      if (value === undefined || value === '') {
        if (optional) return '';
        throw new CliError(`${namespace} needs ${name}. Set it in your shell or in .env.local, then run this again.`);
      }
      return value;
    });
  }

  #read(path: string, label: string): Promise<unknown> {
    return this.#memo(`file:${path}`, async () => {
      let text: string;
      try {
        text = await readFile(path, 'utf8');
      } catch {
        throw new CliError(
          path.startsWith(this.bundled) ? `There is no Crumza item named "${label}".` : `Cannot read ${path}.`,
        );
      }
      try {
        return JSON.parse(text) as unknown;
      } catch {
        throw new CliError(`${path} is not valid JSON.`);
      }
    });
  }

  #fetch(request: Request, label: string): Promise<unknown> {
    return this.#memo(`url:${request.url}:${JSON.stringify(request.headers)}`, async () => {
      const get = this.#options.fetch ?? fetch;
      let response: Response;
      try {
        response = await get(request.url, {
          headers: { accept: 'application/json', 'user-agent': 'crumza', ...request.headers },
          signal: AbortSignal.timeout(30_000),
        });
      } catch {
        throw new CliError(`Could not reach ${new URL(request.url).host} for ${label}. Check the connection.`);
      }
      if (!response.ok) {
        const reasons: Record<number, string> = {
          401: 'asked for a key, or refused the one sent',
          403: 'refused access with that key',
          404: 'has no such item',
          410: 'has removed that item',
        };
        throw new CliError(
          `${label}: ${new URL(request.url).host} ${reasons[response.status] ?? `answered ${response.status}`}.`,
        );
      }
      try {
        return (await response.json()) as unknown;
      } catch {
        throw new CliError(`${label}: the answer from ${new URL(request.url).host} is not JSON.`);
      }
    });
  }

  #memo(key: string, load: () => Promise<unknown>): Promise<unknown> {
    // One read per source per run, however many items ask for it.
    let pending = this.#cache.get(key);
    if (!pending) {
      pending = load();
      this.#cache.set(key, pending);
    }
    return pending;
  }
}

export interface Resolved {
  readonly address: Address;
  readonly item: Item;
}

/** An item's dependency: a bare name is a Crumza item, whichever registry the item came from. */
export const dependencyAddress = (dependency: string): Address => parseAddress(dependency);

/** Loads the items and everything they need, dependencies first, each once. */
export async function resolveTree(addresses: readonly Address[], registries: Registries): Promise<Resolved[]> {
  // Load breadth first, a level at a time, so a cycle between items cannot leave a load waiting on itself.
  const loaded = new Map<string, Resolved>();
  let frontier: readonly Address[] = addresses;
  while (frontier.length > 0) {
    const fresh = [...new Map(frontier.map((a) => [addressKey(a), a])).values()].filter(
      (a) => !loaded.has(addressKey(a)),
    );
    const level = await Promise.all(fresh.map(async (address) => ({ address, item: await registries.item(address) })));
    for (const resolved of level) loaded.set(addressKey(resolved.address), resolved);
    frontier = level.flatMap(({ item }) => (item.registryDependencies ?? []).map(dependencyAddress));
  }

  const order: Resolved[] = [];
  const done = new Set<string>();
  const visit = (address: Address): void => {
    const key = addressKey(address);
    const resolved = loaded.get(key);
    if (done.has(key) || !resolved) return;
    done.add(key);
    for (const dep of resolved.item.registryDependencies ?? []) visit(dependencyAddress(dep));
    order.push(resolved);
  };
  for (const address of addresses) visit(address);
  return order;
}
