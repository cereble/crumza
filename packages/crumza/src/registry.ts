import { statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import { LinkError, OversizeError, readProjectFile, refusalWords } from './fs-safe.ts';
import {
  type Catalog,
  CLI_VARIABLES,
  type Config,
  DEPENDENCY,
  dependencyError,
  fieldProblem,
  type Item,
  NAME,
  NAMESPACE,
  oneLine,
  parseCatalog,
  parseItem,
  quoted,
  type RegistryConfig,
  refusedVariable,
  registryHost,
  secure,
  urlProblem,
  VARIABLE,
  VARIABLE_PREFIX,
  variableRefusal,
} from './schema.ts';
import { CliError, type ErrorCode } from './ui.ts';

export { CLI_VARIABLES };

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
  readonly total: number;
  readonly items: number;
  readonly requests: number;
  readonly redirects: number;
  readonly timeout: number;
  readonly envFile: number;
} = {
  /** The largest answer read from a registry, in bytes, once gzip or any other encoding is undone. */
  body: 5 * 1024 * 1024,
  /** All the answers one command reads, together, in bytes once decoded. */
  total: 50 * 1024 * 1024,
  /** Items in one tree from anywhere but the bundled registry. */
  items: 500,
  /** Requests in flight at once. */
  requests: 8,
  /** Redirects followed for one request, all within the same site. */
  redirects: 5,
  /** Milliseconds for one request, its redirects and its answer. */
  timeout: 30_000,
  /** The largest env file read for `${VAR}`, in bytes: a few keys, never a whole disk. */
  envFile: 64 * 1024,
};

/** What `${VAR}` may read. */
export interface Env {
  /** Variables that start with CRUMZA_, by name. */
  readonly values: Readonly<Record<string, string>>;
  /** The env files that were passed over, each with why, for the error that follows when a value is missing. */
  readonly skipped: readonly string[];
}

// Highest precedence first: a value found in one of these is kept over the same name further down.
const ENV_FILES = ['.env.local', '.env'];

/**
 * The variables `${VAR}` may read: those that start with CRUMZA_, from the shell, then `.env.local`, then `.env` in
 * the project, the first found kept. Every other name stays out, so a crumza.json from someone else cannot send HOME,
 * a cloud key or an app's secret to their server. An env file is read only as a plain file of its own, at most 64 KB:
 * a link, a named pipe or a huge file is passed over and named in `skipped`.
 */
export async function projectEnv(
  root: string,
  shell: Readonly<Record<string, string | undefined>> = process.env,
): Promise<Env> {
  // No prototype: a variable named like one of Object's own properties reads as unset.
  const values: Record<string, string> = Object.create(null);
  const keep = (from: Readonly<Record<string, string | undefined>>): void => {
    for (const [name, value] of Object.entries(from)) {
      // The CLI's own settings are never registry keys, wherever they are set.
      const key = name.startsWith(VARIABLE_PREFIX) && !CLI_VARIABLES.includes(name);
      if (key && value !== undefined && !Object.hasOwn(values, name)) values[name] = value;
    }
  };
  keep(shell);
  const skipped: string[] = [];
  for (const file of ENV_FILES) {
    let text: string | undefined;
    try {
      text = await readProjectFile(root, file, LIMITS.envFile);
    } catch (error) {
      if (!(error instanceof LinkError || error instanceof OversizeError)) throw error;
      skipped.push(`${file} ${whySkipped(error)}, so it was not read.`);
      continue;
    }
    if (text !== undefined) keep(parseEnv(text));
  }
  return { values, skipped };
}

/** Why an env file was passed over, in a few words. */
const whySkipped = (error: LinkError | OversizeError): string =>
  error instanceof OversizeError
    ? `is over ${LIMITS.envFile / 1024} KB`
    : error.reason === undefined
      ? 'could not be checked'
      : refusalWords(error.reason);

/**
 * The registry folder CRUMZA_REGISTRY_DIR names, absolute, for working on the registry itself; undefined when it is
 * unset. Its items are not Crumza's word: anyone who can set a variable for the CLI, a planted .mcp.json among them,
 * can point it at their own folder, so its text is framed and marked as a local registry's.
 */
export function localRegistry(value: string | undefined = process.env.CRUMZA_REGISTRY_DIR): string | undefined {
  if (!value) return undefined;
  // Never echoed: a value set by someone else could hold lines written to read as orders.
  const hint = 'Unset CRUMZA_REGISTRY_DIR, or point it at a registry folder with a plain name.';
  if (UNPRINTABLE.test(value)) {
    throw new CliError('CRUMZA_REGISTRY_DIR holds a control character or a line break, so it is not used.', {
      code: 'usage',
      hint,
    });
  }
  // Resolved once, against the working folder, and shown absolute from then on.
  const folder = resolve(value);
  if (!statSync(folder, { throwIfNoEntry: false })?.isDirectory()) {
    throw new CliError('CRUMZA_REGISTRY_DIR does not name a folder, so it is not used.', { code: 'usage', hint });
  }
  return folder;
}

// Control characters and line breaks.
// biome-ignore lint/suspicious/noControlCharactersInRegex: matching control characters is the point.
const UNPRINTABLE = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;

export interface RegistryOptions {
  /** The project root: relative item paths are read from here. */
  readonly root: string;
  readonly config?: Config | undefined;
  /** Reads what `${VAR}` may use, as `projectEnv` does; called only once a registry's settings ask for a variable. */
  readonly env?: (() => Promise<Env>) | undefined;
  /**
   * The folder of Crumza's own registry, in place of the one packaged with the CLI: only a caller in code can vouch
   * for one, as the tests and the registry build do. Without it, CRUMZA_REGISTRY_DIR may name a local registry.
   */
  readonly bundled?: string | undefined;
  readonly fetch?: typeof fetch;
}

const defaultBundled = fileURLToPath(new URL('../registry/', import.meta.url));

interface Request {
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
}

const hintOf = (name: string, host: string): { hint: string } => ({ hint: variableRefusal(name, host).hint });

const insecure = (label: string, code: ErrorCode): CliError =>
  new CliError(`${label}: registries are reached over https. Plain http works only on this computer (localhost).`, {
    code,
  });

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

/** The bytes every answer in one run has brought so far, against the budget for the run. */
interface Budget {
  used: number;
}

const mb = (bytes: number): string => `${bytes / 1024 / 1024} MB`;

const overBudget = (host: string): CliError =>
  new CliError(
    `The registries sent more than ${mb(LIMITS.total)} in one run, more than any set of items needs. ${host} sent the last of it.`,
    { code: 'network' },
  );

/**
 * Reads an answer up to the size limit, from the stream, so a huge answer is cut off rather than held. The bytes
 * counted are the decoded ones, after gzip, and they count against the run's budget too.
 */
async function readCapped(
  response: Response,
  label: string,
  host: string,
  budget: Budget,
  signal: AbortSignal,
): Promise<string> {
  const tooBig = (): CliError =>
    new CliError(`${label}: the answer from ${host} is over ${mb(LIMITS.body)}, more than any item needs.`, {
      code: 'network',
    });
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
      budget.used += value.byteLength;
      const over = size > LIMITS.body ? tooBig() : budget.used > LIMITS.total ? overBudget(host) : undefined;
      if (over) {
        await reader.cancel().catch(() => undefined);
        throw over;
      }
      chunks.push(value);
    }
  } catch (error) {
    if (error instanceof CliError) throw error;
    throw new CliError(
      signal.aborted
        ? `${label}: ${host} did not finish sending it within ${LIMITS.timeout / 1000} seconds.`
        : `${label}: ${host} stopped sending before the answer was complete.`,
      { code: 'network' },
    );
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** Reads items and catalogs from the bundled registry, configured namespaces, URLs and files. */
export class Registries {
  readonly #options: RegistryOptions;
  readonly #cache = new Map<string, Promise<unknown>>();
  readonly #gate = new Gate(LIMITS.requests);
  readonly #budget: Budget = { used: 0 };
  readonly #local: string | undefined;
  #env: Promise<Env> | undefined;

  constructor(options: RegistryOptions) {
    this.#options = options;
    this.#local = options.bundled === undefined ? localRegistry() : undefined;
  }

  /** The folder bare names are read from: the packaged registry, or the one a caller or CRUMZA_REGISTRY_DIR names. */
  get bundled(): string {
    return this.#options.bundled ?? this.#local ?? defaultBundled;
  }

  /** The folder CRUMZA_REGISTRY_DIR named, when it stands in for Crumza's own registry; undefined otherwise. */
  get local(): string | undefined {
    return this.#local;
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
        : await this.#fetch(await this.#request(namespace, 'index'), namespace);
    return parseCatalog(json, namespace);
  }

  async #json(address: Address, label: string): Promise<unknown> {
    if (address.kind === 'file') {
      const path = address.path.startsWith('~/') ? join(homedir(), address.path.slice(2)) : address.path;
      return this.#read(isAbsolute(path) ? path : resolve(this.#options.root, path), label);
    }
    if (address.kind === 'url') {
      // A URL comes from the command line: one that is not a URL, or not reachable safely, is a wrong argument.
      if (!URL.canParse(address.url)) {
        throw new CliError(`${quoted(address.url)} is not a URL.`, {
          code: 'usage',
          hint: 'Give the full address of an item, such as "https://example.com/r/chart.json".',
        });
      }
      if (!secure(new URL(address.url))) throw insecure(label, 'usage');
      return this.#fetch({ url: address.url, headers: {} }, label);
    }
    if (address.namespace === BUILTIN) return this.#read(join(this.bundled, 'items', `${address.name}.json`), label);
    return this.#fetch(await this.#request(address.namespace, address.name), label);
  }

  /**
   * The request for an item of a configured registry. The URL is taken as written: `{name}` fills its path or query,
   * and `${VAR}` fills only header and query values, so no variable can choose the host a request goes to. The checks
   * crumza.json passed when it was read are made again, for settings that did not come from it.
   */
  async #request(namespace: string, name: string): Promise<Request> {
    const registries = this.#options.config?.registries;
    const config: RegistryConfig | undefined =
      registries && Object.hasOwn(registries, namespace) ? registries[namespace] : undefined;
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
    const invalid = (problem: string): CliError =>
      new CliError(`${namespace} in crumza.json: ${problem}.`, {
        code: 'invalid-config',
        hint: 'Fix that setting in crumza.json.',
      });
    const problem = urlProblem(url);
    if (problem) throw invalid(problem);
    const host = registryHost(url);
    for (const [kind, fields] of [
      ['header', headers],
      ['param', params],
    ] as const) {
      for (const [field, value] of Object.entries(fields)) {
        const wrong = fieldProblem(kind, field, value);
        if (wrong) throw invalid(wrong);
        // Refused before any request: a value that asks for a variable that is never sent.
        const refused = refusedVariable(value);
        if (refused)
          throw new CliError(variableRefusal(refused, host).message, {
            code: 'invalid-config',
            ...hintOf(refused, host),
          });
      }
    }
    // The env files are read only now, and only when a value asks for a variable.
    const asks = [...Object.values(headers), ...Object.values(params)].some((value) => value.includes('${'));
    const env = asks ? await this.#loadEnv() : { values: {}, skipped: [] };
    const expanded = new URL(url.replaceAll('{name}', encodeURIComponent(name)));
    for (const [key, value] of Object.entries(params)) {
      const filled = this.#expand(value, host, env, true);
      if (filled) expanded.searchParams.set(key, filled);
    }
    // No prototype: a header named __proto__ stays a header.
    const filledHeaders: Record<string, string> = Object.create(null);
    for (const [key, value] of Object.entries(headers)) {
      const filled = this.#expand(value, host, env);
      if (filled.trim()) filledHeaders[key] = filled;
    }
    return { url: expanded.toString(), headers: filledHeaders };
  }

  #loadEnv(): Promise<Env> {
    this.#env ??= this.#options.env?.() ?? Promise.resolve({ values: {}, skipped: [] });
    return this.#env;
  }

  /**
   * Fills `${VAR}` from the CRUMZA_ variables, once `#request` has refused every other name; a missing one is an error
   * unless the value is optional.
   */
  #expand(template: string, host: string, env: Env, optional = false): string {
    return template.replace(VARIABLE, (_, name: string) => {
      const value = Object.hasOwn(env.values, name) ? env.values[name] : undefined;
      if (value !== undefined && value !== '') {
        if (!oneLine(value)) {
          throw new CliError(`${name} holds a line break or a control character, which cannot be sent.`, {
            code: 'invalid-config',
          });
        }
        return value;
      }
      if (optional) return '';
      // Named with the host it would go to, so a person can tell a registry they added from one a repo brought.
      throw new CliError(
        [`crumza.json asks for ${name}, to send to ${host}, and it is not set.`, ...env.skipped].join(' '),
        {
          code: 'invalid-config',
          hint: `If you added ${host} yourself, put its key in the project's .env.local as ${name}. If you did not, remove it from crumza.json.`,
        },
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
    if (!secure(url)) throw insecure(label, 'invalid-config');
    // A run whose budget is spent sends nothing more: the requests still waiting their turn stop here.
    if (this.#budget.used > LIMITS.total) throw overBudget(url.host);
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
            : `Could not reach ${url.host} for ${label}.`,
          { code: 'network', hint: 'Check the connection, and that the registry is up.' },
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
    const text = await readCapped(response, label, url.host, this.#budget, signal);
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
