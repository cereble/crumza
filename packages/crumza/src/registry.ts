import { readFile, realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import { inside } from './fs-safe.ts';
import {
  type Catalog,
  type Config,
  DEPENDENCY,
  dependencyError,
  type Item,
  NAME,
  NAMESPACE,
  parseCatalog,
  parseItem,
  quoted,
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

/** Limits on what a registry can make the CLI do, whoever runs it. */
export const LIMITS: {
  readonly body: number;
  readonly items: number;
  readonly requests: number;
  readonly redirects: number;
  readonly timeout: number;
} = {
  /** The largest answer read from a registry, in bytes. */
  body: 5 * 1024 * 1024,
  /** Items in one tree from anywhere but the bundled registry. */
  items: 500,
  /** Requests in flight at once. */
  requests: 8,
  /** Redirects followed for one request, all within the same site. */
  redirects: 5,
  /** Milliseconds for one request, its redirects and its answer. */
  timeout: 30_000,
};

/** Shell variables with this prefix reach registries; others stay in the shell. */
export const SHELL_PREFIX = 'CRUMZA_';

/**
 * The variables `${VAR}` may read: those in `.env` and `.env.local` in the project, then shell variables that start
 * with CRUMZA_. Every other shell variable stays out, so a crumza.json from someone else cannot send HOME or a cloud
 * key to their server. An env file that is a link to outside the project is not read, for the same reason.
 */
export async function projectEnv(
  root: string,
  shell: Readonly<Record<string, string | undefined>> = process.env,
): Promise<Readonly<Record<string, string | undefined>>> {
  // No prototype: a variable named like one of Object's own properties reads as unset.
  const env: Record<string, string | undefined> = Object.create(null);
  const realRoot = await realpath(root).catch(() => root);
  for (const file of ['.env', '.env.local']) {
    try {
      const path = await realpath(join(root, file));
      if (!inside(realRoot, path)) continue;
      Object.assign(env, parseEnv(await readFile(path, 'utf8')));
    } catch {
      // No such file: nothing to read.
    }
  }
  for (const [name, value] of Object.entries(shell)) {
    if (name.startsWith(SHELL_PREFIX) && value !== undefined) env[name] = value;
  }
  return env;
}

export interface RegistryOptions {
  /** The project root: relative item paths and env files are read from here. */
  readonly root: string;
  readonly config?: Config | undefined;
  /** What `${VAR}` may read, from `projectEnv`. */
  readonly env: Readonly<Record<string, string | undefined>>;
  /** The shell's own variables, only to say so when one is asked for but not allowed. `process.env` by default. */
  readonly shell?: Readonly<Record<string, string | undefined>> | undefined;
  /** The folder holding the free registry's `index.json` and `items/`. */
  readonly bundled?: string | undefined;
  readonly fetch?: typeof fetch;
}

const defaultBundled = fileURLToPath(new URL('../registry/', import.meta.url));

interface Request {
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
}

/** Plain http reaches only this computer; anything else must be https. */
const secure = (url: URL): boolean =>
  url.protocol === 'https:' ||
  (url.protocol === 'http:' &&
    (url.hostname === 'localhost' ||
      url.hostname.endsWith('.localhost') ||
      url.hostname === '[::1]' ||
      /^127(\.\d{1,3}){3}$/.test(url.hostname)));

const insecure = (label: string): CliError =>
  new CliError(`${label}: registries are reached over https. Plain http works only on this computer (localhost).`);

/** Runs at most `size` tasks at once; the rest wait their turn. */
class Gate {
  #free: number;
  readonly #waiting: (() => void)[] = [];

  constructor(size: number) {
    this.#free = size;
  }

  async run<T>(task: () => Promise<T>): Promise<T> {
    if (this.#free > 0) this.#free--;
    else await new Promise<void>((resolve) => this.#waiting.push(resolve));
    try {
      return await task();
    } finally {
      const next = this.#waiting.shift();
      if (next) next();
      else this.#free++;
    }
  }
}

/** Reads an answer up to the size limit, from the stream, so a huge answer is cut off rather than held. */
async function readCapped(response: Response, label: string, host: string): Promise<string> {
  const tooBig = (): CliError =>
    new CliError(
      `${label}: the answer from ${host} is over ${LIMITS.body / 1024 / 1024} MB, more than any item needs.`,
      { code: 'network' },
    );
  if (Number(response.headers.get('content-length') ?? 0) > LIMITS.body) {
    await response.body?.cancel().catch(() => undefined);
    throw tooBig();
  }
  if (!response.body) return '';
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > LIMITS.body) {
        await reader.cancel().catch(() => undefined);
        throw tooBig();
      }
      chunks.push(value);
    }
  } catch (error) {
    if (error instanceof CliError) throw error;
    throw new CliError(`${label}: the answer from ${host} broke off. Check the connection.`, { code: 'network' });
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

// Stands in for {name} while a registry's URL is checked; lowercase, as hosts are.
const PROBE = 'crumzanameprobe';

/** Reads items and catalogs from the bundled registry, configured namespaces, URLs and files. */
export class Registries {
  readonly #options: RegistryOptions;
  readonly #cache = new Map<string, Promise<unknown>>();
  readonly #gate = new Gate(LIMITS.requests);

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

  /**
   * The request for an item of a configured registry. The URL is taken as written: `{name}` fills its path or query,
   * and `${VAR}` fills only header and query values, so no variable can choose the host a request goes to.
   */
  #request(namespace: string, name: string): Request {
    const config: RegistryConfig | undefined = this.#options.config?.registries?.[namespace];
    if (!config) {
      if (namespace === PRO) {
        throw new CliError('Crumza Pro is not open yet. The free components are all here.', { code: 'not-found' });
      }
      throw new CliError(
        `No registry named ${namespace}. Add it to "registries" in crumza.json, for example ` +
          `"${namespace}": "https://example.com/r/{name}.json".`,
        { code: 'not-found' },
      );
    }
    const { url, headers = {}, params = {} } = typeof config === 'string' ? { url: config } : config;
    if (url.includes('${')) {
      throw new CliError(`${namespace}: variables go in "headers" or "params", never in the URL.`);
    }
    let probe: URL;
    try {
      probe = new URL(url.replaceAll('{name}', PROBE));
    } catch {
      throw new CliError(`${namespace}: ${quoted(url)} is not a URL.`);
    }
    if (probe.host.includes(PROBE) || probe.username || probe.password) {
      throw new CliError(`${namespace}: {name} goes in the URL's path or query, and keys go in "headers".`);
    }
    if (!secure(probe)) throw insecure(namespace);
    const expanded = new URL(url.replaceAll('{name}', encodeURIComponent(name)));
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

  /** Fills `${VAR}` from the allowed variables; a missing variable is an error unless the value is optional. */
  #expand(template: string, namespace: string, optional = false): string {
    const own = (from: Readonly<Record<string, string | undefined>>, name: string): string | undefined =>
      Object.hasOwn(from, name) ? from[name] : undefined;
    return template.replace(/\$\{(\w+)\}/g, (_, name: string) => {
      const value = own(this.#options.env, name);
      if (value !== undefined && value !== '') return value;
      if (!name.startsWith(SHELL_PREFIX) && own(this.#options.shell ?? process.env, name)) {
        throw new CliError(
          `${namespace} needs ${name}. ${name} is set in your shell, but registries get only shell variables that ` +
            `start with ${SHELL_PREFIX}: put ${name} in .env.local, or set ${SHELL_PREFIX}${name} and write ` +
            `\${${SHELL_PREFIX}${name}} in crumza.json.`,
        );
      }
      if (optional) return '';
      throw new CliError(
        `${namespace} needs ${name}. Put it in .env.local${name.startsWith(SHELL_PREFIX) ? ' or set it in your shell' : ''}, then run this again.`,
      );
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
          { code: 'not-found' },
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
    return this.#memo(`url:${request.url}:${JSON.stringify(request.headers)}`, () =>
      this.#gate.run(() => this.#download(request, label)),
    );
  }

  /** One request: redirects followed by hand, within the same site only, then the answer read up to the limit. */
  async #download(request: Request, label: string): Promise<unknown> {
    const get = this.#options.fetch ?? fetch;
    const signal = AbortSignal.timeout(LIMITS.timeout);
    let url = new URL(request.url);
    if (!secure(url)) throw insecure(label);
    let response: Response;
    for (let hops = 0; ; hops++) {
      try {
        response = await get(url, {
          headers: { accept: 'application/json', 'user-agent': 'crumza', ...request.headers },
          redirect: 'manual',
          signal,
        });
      } catch {
        throw new CliError(
          signal.aborted
            ? `${label}: ${url.host} did not answer within ${LIMITS.timeout / 1000} seconds.`
            : `Could not reach ${url.host} for ${label}. Check the connection.`,
          { code: 'network' },
        );
      }
      const location = response.status >= 300 && response.status < 400 ? response.headers.get('location') : null;
      if (location === null) break;
      await response.body?.cancel().catch(() => undefined);
      let next: URL;
      try {
        next = new URL(location, url);
      } catch {
        throw new CliError(`${label}: ${url.host} sent a redirect that is not a URL.`, { code: 'network' });
      }
      // Headers carry keys: a redirect to another site, or from https down to http, would hand them over.
      if (next.origin !== url.origin) {
        throw new CliError(
          `${label}: ${url.host} sent a redirect to ${next.origin}. Crumza follows a redirect only within the same site.`,
          { code: 'network' },
        );
      }
      if (hops >= LIMITS.redirects) {
        throw new CliError(`${label}: ${url.host} sent more than ${LIMITS.redirects} redirects.`, { code: 'network' });
      }
      url = next;
    }
    if (!response.ok) {
      await response.body?.cancel().catch(() => undefined);
      const reasons: Record<number, string> = {
        401: 'asked for a key, or refused the one sent',
        403: 'refused access with that key',
        404: 'has no such item',
        410: 'has removed that item',
      };
      // Gone or never there is not found; a server failing is out of reach; a refused key is neither.
      const code =
        response.status === 404 || response.status === 410 ? 'not-found' : response.status >= 500 ? 'network' : 'error';
      throw new CliError(`${label}: ${url.host} ${reasons[response.status] ?? `answered ${response.status}`}.`, {
        code,
      });
    }
    const text = await readCapped(response, label, url.host);
    try {
      return JSON.parse(text) as unknown;
    } catch {
      throw new CliError(`${label}: the answer from ${url.host} is not JSON.`);
    }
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

/**
 * An item's dependency: a bare name is a Crumza item, whichever registry the item came from; `@namespace/name` is from
 * that registry. Never a URL or a path: an item cannot send the CLI to read a file here or to reach another site.
 */
export function dependencyAddress(dependency: string): Address {
  if (!DEPENDENCY.test(dependency)) throw new CliError(dependencyError(dependency));
  return parseAddress(dependency);
}

const bundledItem = (address: Address): boolean => address.kind === 'name' && address.namespace === BUILTIN;

/**
 * Loads the items and everything they need, dependencies first, each once. Items from anywhere but the bundled
 * registry are capped, so a registry whose items keep naming new ones stops instead of running on.
 */
export async function resolveTree(addresses: readonly Address[], registries: Registries): Promise<Resolved[]> {
  // Load breadth first, a level at a time, so a cycle between items cannot leave a load waiting on itself.
  const loaded = new Map<string, Resolved>();
  let fetched = 0;
  let frontier: readonly Address[] = addresses;
  while (frontier.length > 0) {
    const fresh = [...new Map(frontier.map((a) => [addressKey(a), a])).values()].filter(
      (a) => !loaded.has(addressKey(a)),
    );
    fetched += fresh.filter((address) => !bundledItem(address)).length;
    if (fetched > LIMITS.items) {
      throw new CliError(
        `These items need more than ${LIMITS.items} items from other registries. A registry's items may be naming new ones without end.`,
      );
    }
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
