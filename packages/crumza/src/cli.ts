import { realpath } from 'node:fs/promises';
import { join, posix as posixPath, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import pkg from '../package.json' with { type: 'json' };
import {
  agentFiles,
  agentsSection,
  enhanceImport,
  importAlias,
  nextLayout,
  pageOverrides,
  plainPath,
  type Setup,
  scriptEntry,
  writeAgents,
} from './agents.ts';
import { buildRegistry } from './build.ts';
import { unifiedDiff } from './diff.ts';
import {
  checkProjectFile,
  crumzaFolder,
  LinkError,
  present,
  readInside,
  readProjectFile,
  writeInside,
  writeProjectFile,
} from './fs-safe.ts';
import {
  COMMANDS,
  flagProblem,
  flagsOf,
  helpDocument,
  helpText,
  isCommand,
  OPTIONS,
  repeatedFlag,
  strayWords,
} from './help.ts';
import { applies, apply, type Installed, inspect, installed, type Planned, plan, removeFiles } from './install.ts';
import { emptyLock, fingerprint, type Lock, readLock, sameText, writeLock } from './lock.ts';
import { enhanceFile, INDEX_CSS, writeManaged } from './managed.ts';
import { serve } from './mcp.ts';
import { logicalFolder, refuseCarriedLinks, refuseHomeFolders } from './place.ts';
import {
  CONFIG_FILE,
  type Detected,
  depends,
  detect,
  findRoot,
  importsTailwind,
  installCommand,
  type Project,
  posix,
  readProject,
  specifier,
  wireCss,
  writeConfig,
} from './project.ts';
import {
  type Address,
  addressKey,
  addressLabel,
  BUILTIN,
  localRegistry,
  parseAddress,
  projectEnv,
  Registries,
  type Resolved,
  resolveTree,
} from './registry.ts';
import {
  type Catalog,
  type Config,
  FRAMEWORKS,
  type Framework,
  ITEM_TYPES,
  type Item,
  type ItemType,
  quoted,
  registryProblems,
  SchemaError,
} from './schema.ts';
import { gap, kindNamed, rank, SEARCH_LIMIT, suggestions, terms } from './search.ts';
import { tailwindCss, themeCss } from './theme.ts';
import {
  accent,
  CliError,
  clean,
  cleaned,
  confirm,
  dim,
  type ErrorCode,
  EXIT_CODES,
  green,
  type Output,
  console_ as out,
  red,
  SILENT,
  yellow,
} from './ui.ts';
import { localOrigin, originOf, outsideLine, randomNonce, throughAlias, viewText } from './view.ts';

export const VERSION: string = pkg.version;

interface Flags {
  readonly cwd: string;
  readonly yes: boolean;
  readonly dryRun: boolean;
  readonly json: boolean;
  readonly overwrite: boolean;
  readonly force: boolean;
  readonly all: boolean;
  readonly icons: boolean;
  readonly allFrameworks: boolean;
  readonly framework?: string | undefined;
  readonly dir?: string | undefined;
  readonly brand?: string | undefined;
  readonly typescript?: boolean | undefined;
  readonly tailwind?: boolean | undefined;
  /** Whether init writes its section into AGENTS.md. */
  readonly agents: boolean;
  readonly registry?: string | undefined;
  readonly kind?: string | undefined;
  readonly out?: string | undefined;
}

/** One run of a command: what stops it. */
interface Run {
  readonly signal: AbortSignal | undefined;
  /** The folder of Crumza's own registry that a caller in code vouches for, in place of the packaged one. */
  readonly registry: string | undefined;
}

interface Context {
  readonly flags: Flags;
  /** Where the answer goes: the JSON under --json. */
  readonly io: Output;
  /** Where the human lines go: nowhere under --json, which prints one document. */
  readonly say: Output;
  readonly run: Run;
  /** Makes the nonce for each frame around another registry's text. */
  readonly nonce: () => string;
}

/** What a caller can set for one run, besides its arguments. */
export interface RunOptions {
  /** Makes the nonce that marks where another registry's text ends; random per frame unless a test fixes it. */
  readonly nonce?: (() => string) | undefined;
  /**
   * The folder of Crumza's own registry, in place of the one packaged with the CLI, for the CLI's own tests. Unlike
   * CRUMZA_REGISTRY_DIR, which anyone who can set a variable can point anywhere, only code can pass this.
   */
  readonly registry?: string | undefined;
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
// A name or @namespace/name, in any case; anything else is a URL or a path and keeps its case.
const NAMED = /^(@[a-z0-9][a-z0-9-]*\/)?[a-z0-9][a-z0-9-]*$/i;
// An npm package, with an optional version made of characters a shell leaves alone.
const NPM_NAME = /^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(@[a-z0-9._^~+-]+)?$/i;
// What --all brings: every component and library. Icons come with --icons; guides are read, not added.
const ALL_TYPES: readonly string[] = ['component', 'lib'];

const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? '' : 's'}`;
const json = (value: unknown): string => JSON.stringify(value, null, 2);
const either = (words: readonly string[]): string =>
  words.length <= 1 ? (words[0] ?? '') : `${words.slice(0, -1).join(', ')} or ${words.at(-1)}`;
const usage = (message: string, hint = 'See "npx crumza --help".'): CliError =>
  new CliError(message, { code: 'usage', hint });
const isGuide = (item: { readonly type: string }): boolean => item.type === 'guide';
const where = (config: Config, path: string): string => posix(join(config.dir, path));

/** Fetch for the registries, stopping when the run is cancelled. */
function watched(run: Run): typeof fetch {
  return (input, init) => {
    const given = init?.signal ?? undefined;
    const signal = run.signal && given ? AbortSignal.any([run.signal, given]) : (run.signal ?? given);
    return fetch(input, { ...init, ...(signal ? { signal } : {}) });
  };
}

/** The registries for one run. The env files are read only if a registry's settings ask for a variable. */
function registriesFor(root: string, config: Config | undefined, run: Run): Registries {
  return new Registries({ root, config, env: () => projectEnv(root), fetch: watched(run), bundled: run.registry });
}

/**
 * The project at or above `cwd`. A crumza.json that cannot be read is an error of its own, never "no project"; one
 * that is a link, or not a plain file, says so and says to replace it, and never suggests writing over it.
 */
async function loadProject(cwd: string): Promise<Project> {
  if (!findRoot(cwd)) {
    throw new CliError(`No ${CONFIG_FILE} here or above.`, {
      code: 'no-project',
      hint: 'Run "npx crumza init" first.',
    });
  }
  try {
    return await readProject(cwd);
  } catch (error) {
    // A link keeps its own message, code and hint: the file must be replaced, not written through.
    if (error instanceof LinkError) throw error;
    if (error instanceof CliError || error instanceof SchemaError) {
      throw new CliError(`${CONFIG_FILE} is invalid. ${error.message}`, {
        code: 'invalid-config',
        hint: `Fix the setting it names in ${CONFIG_FILE}.`,
      });
    }
    throw error;
  }
}

/** The project, or undefined when there is no crumza.json at all. */
const maybeProject = (cwd: string): Promise<Project | undefined> =>
  findRoot(cwd) ? loadProject(cwd) : Promise.resolve(undefined);

// Word characters and dashes, perhaps after a namespace: shaped like a name, so one that is not an item is not found.
const WORDS = /^(@[\w-]+\/)?[\w-]+$/;

const noSuchItem = (name: string, catalog: Catalog): CliError => {
  const close = suggestions(
    name,
    catalog.items.map((entry) => entry.name),
    catalog.aliases ?? {},
  );
  // A part Crumza does not have says so, beside whatever comes close.
  const missing = gap(terms(name.replaceAll('-', ' ')));
  const hint = close.length > 0 ? `Did you mean ${either(close)}?` : 'See everything with "npx crumza list".';
  return new CliError(`There is no Crumza item named "${name}".`, {
    code: 'not-found',
    hint: missing ? `${missing} ${hint}` : hint,
  });
};

/** An item named on the command line: a name in any case, a bare one through the catalog's aliases. */
function itemAddress(input: string, catalog: Catalog): Address {
  const given = input.trim();
  // No item has underscores, so `__proto__` is a name nothing answers to, not a malformed argument.
  if (WORDS.test(given) && !NAMED.test(given)) throw noSuchItem(given, catalog);
  let address: Address;
  try {
    address = parseAddress(NAMED.test(given) ? given.toLowerCase() : given);
  } catch (error) {
    if (error instanceof CliError) throw usage(error.message, 'Name an item such as "button", or "@acme/chart".');
    throw error;
  }
  if (address.kind !== 'name' || address.namespace !== BUILTIN) return address;
  const names = catalog.items.map((entry) => entry.name);
  if (names.includes(address.name)) return address;
  const aliases = catalog.aliases ?? {};
  // Own keys only: "constructor" is no alias, whatever every object inherits.
  const meant = Object.hasOwn(aliases, address.name) ? aliases[address.name] : undefined;
  if (meant !== undefined && names.includes(meant)) return { ...address, name: meant };
  throw noSuchItem(address.name, catalog);
}

const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([\w-]*)/;
// The code fences each framework leaves out of `view` inside a project.
const OTHER_FENCES: Readonly<Record<Framework, readonly string[]>> = { react: ['html'], html: ['tsx', 'jsx'] };

/** The docs without the other framework's code fences; all of them when no framework is given. */
export function forFramework(markdown: string, framework: Framework | undefined): string {
  if (!framework) return markdown;
  const drop = OTHER_FENCES[framework];
  const lines = markdown.split('\n');
  const kept: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    const open = FENCE.exec(line);
    if (!open) {
      kept.push(line);
      continue;
    }
    const marks = open[1] ?? '```';
    let end = i + 1;
    while (end < lines.length) {
      const close = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(lines[end] ?? '');
      if (close?.[1] && close[1][0] === marks[0] && close[1].length >= marks.length) break;
      end++;
    }
    if (drop.includes((open[2] ?? '').toLowerCase())) {
      // Take the blank line after the fence too, so two never meet.
      if (kept.at(-1) === '' && lines[end + 1] === '') end++;
    } else {
      kept.push(...lines.slice(i, end + 1));
    }
    i = end;
  }
  return kept.join('\n');
}

/**
 * The folder --dir names, written plainly; refused unless it is a folder of its own inside the project, with no link
 * on the way to it.
 */
async function dirFlag(root: string, input: string): Promise<string> {
  const path = posixPath
    .normalize(input.replaceAll('\\', '/'))
    .replace(/^(\.\/)+/, '')
    .replace(/\/+$/, '');
  const example = 'Name a folder of its own inside the project, such as "src/crumza".';
  if (path === '' || path === '.') throw usage(`--dir "${input}" is the project itself.`, example);
  if (path.startsWith('/') || /^[a-z]:/i.test(path) || path === '..' || path.startsWith('../')) {
    throw usage(`--dir "${input}" is outside the project.`, example);
  }
  // Whatever else crumza.json refuses, --dir refuses now, before anything is written.
  try {
    await crumzaFolder(root, path);
  } catch (error) {
    if (error instanceof SchemaError) {
      throw usage(`--dir "${input}": ${error.message.replace(/^[^:]*:\s*/, '')}.`, example);
    }
    throw error;
  }
  return path;
}

const describeConfig = (config: Config): string =>
  `${config.framework === 'react' ? 'React' : 'plain HTML'} in ${config.typescript ? 'TypeScript' : 'JavaScript'}, in ${config.dir}`;

/**
 * What init tells coding agents about the project, beyond crumza.json, from the project's own files. Read before init
 * writes anything, so a link in place of one of them stops init with nothing done.
 */
async function projectFacts(
  root: string,
  config: Config,
  detected: Detected,
): Promise<Omit<Setup, 'tailwind' | 'enhance'>> {
  const css = detected.cssEntry ? ((await readProjectFile(root, detected.cssEntry)) ?? '') : '';
  const rules = pageOverrides(css);
  return {
    alias: await importAlias(root, config.dir, detected.dependencies),
    entry: config.framework === 'html' ? await scriptEntry(root) : undefined,
    nextLayout: config.framework === 'react' ? await nextLayout(root, config, detected.dependencies) : undefined,
    overrides: detected.cssEntry && rules.length > 0 ? { file: detected.cssEntry, rules } : undefined,
  };
}

async function init({ flags, io, say, run }: Context): Promise<number> {
  const root = resolve(flags.cwd);
  if (flags.framework !== undefined && !FRAMEWORKS.includes(flags.framework as Framework)) {
    throw usage('--framework is react or html.');
  }
  const plain = flags.brand?.toLowerCase() === 'plain';
  if (flags.brand !== undefined && !plain && !HEX.test(flags.brand)) {
    throw usage('--brand is a hex colour, like #245c46, or plain for black and white.');
  }
  // The real folder, said in the question and the answer, so a person and an agent both see where this lands.
  const real = await realpath(root).catch(() => root);
  await refuseHomeFolders(root);
  const dir = flags.dir === undefined ? undefined : await dirFlag(root, flags.dir);
  // Found even when it is a link: loadProject, or with --force writeConfig, then refuses it rather than follow it.
  if ((await present(root, CONFIG_FILE)) && !flags.force) {
    const { config } = await loadProject(root);
    const same =
      (flags.framework ?? config.framework) === config.framework &&
      (flags.typescript ?? config.typescript) === config.typescript &&
      (dir ?? config.dir) === config.dir;
    if (!same) {
      throw new CliError(`${CONFIG_FILE} is already here, for ${describeConfig(config)}.`, {
        code: 'exists',
        hint: `Add components with "npx crumza add": ${CONFIG_FILE} keeps the settings it has.`,
      });
    }
    say.log(`Already set up, for ${describeConfig(config)}. Next: ${accent('npx crumza add <name>')}.`);
    if (flags.json) io.log(json({ ok: true, created: false, root: real, config }));
    return 0;
  }
  const detected = await detect(root);
  const config: Config = {
    framework: (flags.framework as Framework | undefined) ?? detected.framework,
    typescript: flags.typescript ?? detected.typescript,
    dir: dir ?? detected.dir,
  };
  say.log(`Crumza for ${describeConfig(config).replace(/, in (\S+)$/, `, in ${accent('$1')}`)}.`);
  const tailwind = flags.tailwind === true;
  const folder = await crumzaFolder(root, config.dir);
  const has = async (name: string): Promise<boolean> => (await readInside(folder, name)) !== undefined;
  // The section names the crumza folder throughout: one whose name is not a plain path keeps the section out.
  const agents = flags.agents && plainPath(config.dir);
  if (flags.agents && !agents) {
    say.warn(`AGENTS.md was left alone: the crumza folder ${quoted(config.dir)} is not a name Crumza writes into it.`);
  }
  const files = agents ? await agentFiles(root) : [];
  // Every project file init writes is checked before the first write: a link in place of any stops it here.
  for (const file of [CONFIG_FILE, ...files, ...(detected.cssEntry ? [detected.cssEntry] : [])]) {
    await checkProjectFile(root, file);
  }
  const facts = await projectFacts(root, config, detected);
  const setup = async (): Promise<Setup> => ({
    ...facts,
    tailwind: tailwind || (await has('tailwind.css')),
    enhance: await has(enhanceFile(config)),
  });
  // Crumza is plain CSS and needs nothing else. A project that already has Tailwind 4 gets the layer order that keeps
  // the two apart; the bridge that gives the brand to Tailwind's theme comes only with --tailwind.
  const entryText = detected.cssEntry ? ((await readProjectFile(root, detected.cssEntry)) ?? '') : '';
  const hasTailwind = (detected.tailwind !== undefined && detected.tailwind >= 4) || importsTailwind(entryText);
  // The bridge stays off unless asked for; a project with Tailwind is told, once, what asking would add.
  const offer =
    hasTailwind && flags.tailwind === undefined && !(await has('tailwind.css'))
      ? `Tailwind 4 is here: --tailwind would also give your brand to Tailwind, in ${config.dir}/tailwind.css, as classes such as bg-primary, text-ink-2 and bg-fill-1.`
      : null;
  if (flags.dryRun) {
    // How to use Crumza here, for coding agents, in AGENTS.md (and CLAUDE.md, when there is one).
    const section = agentsSection(config, await setup());
    say.log(`Would write ${CONFIG_FILE}, the core and your brand in ${config.dir}/theme.css.`);
    if (offer) say.log(offer);
    if (agents) say.log(`And this, in ${files.join(' and ')}:\n\n${section}`);
    if (flags.json) {
      io.log(
        json({
          ok: true,
          dryRun: true,
          root: real,
          config,
          agents: files,
          section: agents ? section : null,
          tailwind: offer,
        }),
      );
    }
    return 0;
  }
  if (!flags.yes && !flags.json && !(await confirm(`Set it up in ${real}?`, true))) return 0;
  run.signal?.throwIfAborted();

  const registries = registriesFor(root, config, run);
  const resolved = await resolveTree([parseAddress('core')], registries);
  const lock = await readLock(folder);
  const planned = await plan(resolved, config, folder, lock);
  const { kept } = await apply(planned, { overwrite: flags.force, ask: async () => false }, lock);
  if (flags.force || !(await has('theme.css'))) {
    const brand = plain ? 'plain' : flags.brand ? `#${flags.brand.replace('#', '').toLowerCase()}` : undefined;
    await writeInside(folder, 'theme.css', themeCss(brand));
  }
  if (tailwind && (flags.force || !(await has('tailwind.css'))))
    await writeInside(folder, 'tailwind.css', tailwindCss());
  await writeManaged(folder, config);
  await writeLock(folder, lock, VERSION);
  const indexPath = join(folder, INDEX_CSS);
  const wired = detected.cssEntry
    ? wireCss(entryText, specifier(join(root, detected.cssEntry), indexPath), tailwind || hasTailwind ? 4 : undefined)
    : undefined;
  if (detected.cssEntry && wired !== undefined) await writeProjectFile(root, detected.cssEntry, wired);
  const found = await setup();
  if (agents) await writeAgents(root, agentsSection(config, found));
  // Last, since a crumza.json says the project is set up: a run that stops before here can simply be run again.
  await writeConfig(root, config);

  say.log(`${green('Done.')} ${CONFIG_FILE}, the core and your brand in ${config.dir}/theme.css.`);
  const keptPaths = kept.map((file) => where(config, file.path));
  if (kept.length > 0) {
    say.warn(
      `Kept ${keptPaths.join(', ')}: not the same as Crumza's copy. See the difference with "npx crumza diff core".`,
    );
  }
  if (tailwind) {
    say.log(
      `Your brand is in Tailwind too, from ${config.dir}/tailwind.css: ${dim('bg-primary, text-ink-2, bg-fill-1, rounded-lg')}.`,
    );
  }
  if (offer) say.log(offer);
  if (detected.cssEntry && wired !== undefined) say.log(`Imported ${INDEX_CSS} in ${detected.cssEntry}.`);
  if (!detected.cssEntry) {
    say.log(`Import ${accent(posix(relative(root, indexPath)))} once, at the root of your app.`);
  }
  if (found.overrides) {
    say.warn(
      `${found.overrides.file} sets the page's colours or font outside any layer, which wins over Crumza: ` +
        `${found.overrides.rules.join('; ')}. Remove those declarations if Crumza should set the page.`,
    );
  }
  if (detected.tailwind !== undefined && detected.tailwind < 4) {
    say.warn(
      "Tailwind 3's preflight sits outside every layer and restyles Crumza's controls. Move to Tailwind 4, or turn preflight off.",
    );
  }
  if (config.framework === 'html') {
    say.log(
      found.entry
        ? `Then wire the behaviours, in ${found.entry}: ${dim(`${enhanceImport(config, found.entry)} enhance();`)}`
        : `Then wire the behaviours: import enhance() from ${where(config, enhanceFile(config))} in your entry script, by a relative path from it, and call it once.`,
    );
  }
  if (agents) {
    say.log(`${files.join(' and ')} ${files.length === 1 ? 'tells' : 'tell'} coding agents how to use Crumza here.`);
  }
  say.log(`Next: ${accent('npx crumza add button')}, or see everything with ${accent('npx crumza list')}.`);
  if (flags.json) {
    io.log(
      json({
        ok: true,
        created: true,
        root: real,
        config,
        css: { file: posix(relative(root, indexPath)), importedIn: detected.cssEntry ?? null },
        kept: keptPaths,
        overrides: found.overrides ?? null,
        agents: files,
        tailwind: offer,
      }),
    );
  }
  return 0;
}

const STATUS: Record<Planned['status'], string> = {
  create: 'new',
  same: 'unchanged',
  outdated: 'from an older Crumza',
  changed: 'changed by you',
};

const BROKEN_LOCK =
  'crumza.lock.json could not be read, so Crumza cannot tell its own older files from ones you changed: every file ' +
  'that differs is kept. If a merge left its marks in it, put it back from Git.';

/** The record of what Crumza wrote here, with a word when it cannot be read. */
async function recordOf(dir: string, say: Output): Promise<Lock> {
  const lock = await readLock(dir);
  if (lock.broken) say.warn(BROKEN_LOCK);
  return lock;
}

/** Writes the record, once every item from another registry is in it by name. */
async function record(dir: string, lock: Lock, resolved: readonly Resolved[]): Promise<void> {
  for (const { address } of resolved) {
    if (address.kind === 'name' && address.namespace !== BUILTIN) lock.items.add(addressKey(address));
  }
  await writeLock(dir, lock, VERSION);
}

/** An item with files, none of them for this framework. */
const nothingFor = (item: Item, config: Config): boolean =>
  item.files.length > 0 && !item.files.some((file) => applies(file, config));

/** What there is to write of a tree: a guide has no files, and an item may need one only the other framework uses. */
const writable = (tree: readonly Resolved[], config: Config): Resolved[] =>
  tree.filter(({ item }) => !nothingFor(item, config) && !isGuide(item));

/** The items these files belong to, each once. */
const itemsOf = (files: readonly Planned[]): string => [...new Set(files.map((file) => file.item))].join(', ');

/** Everything already in the project, with what it needs, as this version has it. */
async function installedTree(registries: Registries, config: Config, dir: string, lock: Lock): Promise<Resolved[]> {
  const here = (await installedItems(registries, config, dir, lock)).filter(({ state }) => state !== 'absent');
  const names = [...here.map(({ item }) => item.name), ...lock.items];
  return writable(await resolveTree(names.map(parseAddress), registries), config);
}

/** The command that installs what these items import and the project does not list; null when there is nothing. */
function missingPackages(
  resolved: readonly Resolved[],
  config: Config,
  detected: Detected,
  say: Output,
): string | null {
  const needed = [...new Set(resolved.flatMap(({ item }) => item.dependencies ?? []))];
  // A registry's text never reaches a command line someone may paste: only real package names do.
  const named = needed.filter((dep) => NPM_NAME.test(dep));
  if (named.length < needed.length)
    say.warn('An item lists an npm dependency that is not a package name; it was left out.');
  const missing = named.filter((dep) => !depends(detected.dependencies, dep.replace(/(?<=.)@.*$/, '')));
  if (config.framework === 'react' && !depends(detected.dependencies, 'react')) missing.unshift('react', 'react-dom');
  const install = missing.length > 0 ? installCommand(detected.packageManager, missing) : null;
  if (install) say.warn(`Install what these need: ${install}`);
  return install;
}

/** Asks before a file with a person's changes is replaced; without a terminal to ask on, it is kept. */
const askFirst =
  (flags: Flags, question: (path: string) => string, config: Config) =>
  (file: Planned): Promise<boolean> =>
    flags.yes || flags.json ? Promise.resolve(false) : confirm(question(where(config, file.path)), false);

async function add({ flags, io, say, run }: Context, names: readonly string[]): Promise<number> {
  const { config, dir, root } = await loadProject(flags.cwd);
  if (names.length === 0 && !flags.all && !flags.icons) {
    throw usage(
      'Name what to add, for example "npx crumza add button dialog".',
      '"npx crumza list" shows everything; --all adds every component and library, --icons every icon.',
    );
  }
  const registries = registriesFor(root, config, run);
  const catalog = await registries.catalog();
  const bulk = catalog.items
    .filter(
      (entry) =>
        entry.frameworks.includes(config.framework) &&
        ((flags.all && ALL_TYPES.includes(entry.type)) || (flags.icons && entry.type === 'icons')),
    )
    .map((entry) => parseAddress(entry.name));
  const wanted = [...bulk, ...names.map((name) => itemAddress(name, catalog))];
  const asked = new Set(wanted.map(addressKey));
  const tree = await resolveTree(wanted, registries);
  // A guide is read, not added: it has docs and no files.
  const guides = tree
    .filter(({ address, item }) => asked.has(addressKey(address)) && isGuide(item))
    .map(({ address }) => addressLabel(address));
  // Asked for by name, an item with nothing for this framework is refused; needed by another it is passed over.
  const unusable = tree.filter(({ address, item }) => asked.has(addressKey(address)) && nothingFor(item, config));
  if (unusable.length > 0) {
    throw new CliError(
      `${unusable.map(({ address }) => addressLabel(address)).join(', ')} ${unusable.length === 1 ? 'has' : 'have'} nothing for ${config.framework} projects.`,
    );
  }
  const resolved = writable(tree, config);
  const read =
    guides.length > 0
      ? `${either(guides)} ${guides.length === 1 ? 'is a guide' : 'are guides'}, with nothing to add: read ${guides.length === 1 ? 'it' : 'them'} with ${accent(`npx crumza view ${guides.join(' ')}`)}.`
      : undefined;
  if (resolved.length === 0) {
    if (read) say.log(read);
    if (flags.json) {
      io.log(json({ ok: true, added: [], written: [], updated: [], kept: [], guides, install: null }));
    }
    return 0;
  }
  const lock = await recordOf(dir, say);
  const own = await plan(resolved, config, dir, lock);
  // Parts share code, so new ones beside old may not fit. Once anything these need is from an older Crumza, all that
  // nobody changed comes up to date with it, and what somebody did change is named.
  const others = own.some((file) => file.status === 'outdated')
    ? (await plan([...resolved, ...(await installedTree(registries, config, dir, lock))], config, dir, lock)).filter(
        (file) => !own.some((each) => each.path === file.path),
      )
    : [];
  const planned = [...own, ...others.filter((file) => file.status === 'outdated' || file.status === 'create')];
  const behind = others.filter((file) => file.status === 'changed' && file.news);
  if (flags.dryRun) {
    for (const file of planned) say.log(`${STATUS[file.status].padEnd(21)} ${where(config, file.path)}`);
    if (read) say.log(read);
    if (flags.json) {
      io.log(
        json({
          ok: true,
          dryRun: true,
          files: planned.map((file) => ({ path: where(config, file.path), status: file.status })),
          guides,
        }),
      );
    }
    return 0;
  }
  // Read before anything is written: a package.json that is a link stops the run with nothing done.
  const detected = await detect(root);
  run.signal?.throwIfAborted();
  const ask = askFirst(flags, (path) => `${path} has your changes. Replace it?`, config);
  const { written, kept } = await apply(planned, { overwrite: flags.overwrite, ask }, lock);
  await writeManaged(dir, config);
  await record(dir, lock, resolved);

  // An item whose changed files were all kept, with nothing of it written, was not added: the hint says how to
  // replace them.
  const keptItems = [...new Set(kept.map((file) => file.item))];
  const allKept = (label: string): boolean => keptItems.includes(label) && !written.some((file) => file.item === label);
  const added = resolved
    .filter(({ address }) => flags.all || flags.icons || asked.has(addressKey(address)))
    .map(({ address }) => addressLabel(address))
    .filter((label) => !allKept(label));
  const updated = written.filter((file) => file.status === 'outdated');
  const fresh = written.filter((file) => file.status !== 'outdated');
  if (fresh.length > 0 && added.length > 0) {
    say.log(`${green('Added')} ${added.join(', ')}: ${plural(fresh.length, 'file')} written.`);
  } else if (written.length === 0 && kept.length === 0) {
    say.log(`Already added: ${added.join(', ')}.`);
  }
  if (!flags.all && !flags.icons) for (const file of fresh) say.log(dim(`  ${where(config, file.path)}`));
  if (updated.length > 0) {
    say.log(`${green('Updated')} ${plural(updated.length, 'file')} from an older Crumza: ${itemsOf(updated)}.`);
  }
  const keptMessage = `Kept your changes in ${kept.map((f) => f.path).join(', ')}.`;
  // Kept files are no failure to mend, and the hint gives no command that would throw the person's work away: it
  // says where the choice is explained, for someone who does mean to take Crumza's copy.
  const keptHint = kept.some((file) => file.news)
    ? 'Crumza has a newer copy of what you changed, which the rest may need. See both with "npx crumza diff", or how to take Crumza\'s with "npx crumza add --help".'
    : 'Your changes are kept, and nothing else is needed. See them with "npx crumza diff". To take Crumza\'s copy instead, see "npx crumza add --help".';
  if (kept.length > 0) say.warn(`${keptMessage} ${keptHint}`);
  if (behind.length > 0) say.warn(behindNote(behind, config));
  if (read) say.log(read);

  const install = missingPackages(resolved, config, detected, say);
  const documented =
    flags.all || flags.icons
      ? []
      : resolved
          .filter(({ address, item }) => item.docs && asked.has(addressKey(address)))
          .map(({ address }) => addressLabel(address));
  if (documented.length > 0) {
    say.log(
      `How to use ${documented.length === 1 ? 'it' : 'them'}: ${accent(`npx crumza view ${documented.join(' ')}`)}`,
    );
  }
  if (flags.json) {
    io.log(
      json({
        ok: kept.length === 0,
        ...(kept.length > 0 ? { code: 'kept', message: keptMessage, hint: keptHint } : {}),
        added,
        written: written.map((file) => where(config, file.path)),
        updated: updated.map((file) => where(config, file.path)),
        kept: kept.map((file) => where(config, file.path)),
        behind: behind.map((file) => where(config, file.path)),
        guides,
        install,
      }),
    );
  }
  return kept.length > 0 ? EXIT_CODES.kept : 0;
}

/** What to do about files both a person and Crumza changed. */
const behindNote = (files: readonly Planned[], config: Config): string =>
  `Kept ${files.map((file) => where(config, file.path)).join(', ')}: you changed ${files.length === 1 ? 'it' : 'them'}, and Crumza has something newer. ` +
  `See both with "npx crumza diff ${itemsOf(files).replaceAll(',', '')}".`;

/**
 * Brings everything Crumza wrote here up to this version, together, since the parts share code: files as an older
 * Crumza left them, and any that are new. A file a person changed is kept, and named when Crumza changed it too.
 */
async function update({ flags, io, say, run }: Context): Promise<number> {
  const { config, dir, root } = await loadProject(flags.cwd);
  const registries = registriesFor(root, config, run);
  const lock = await recordOf(dir, say);
  const resolved = await installedTree(registries, config, dir, lock);
  const planned = (await plan(resolved, config, dir, lock)).filter((file) => file.status !== 'changed' || file.news);
  const moving = planned.filter((file) => file.status !== 'same');
  if (flags.dryRun) {
    for (const file of moving) say.log(`${STATUS[file.status].padEnd(21)} ${where(config, file.path)}`);
    if (moving.length === 0) say.log(`Everything is up to date with ${VERSION}.`);
    if (flags.json) {
      const files = moving.map((file) => ({ path: where(config, file.path), status: file.status }));
      io.log(json({ ok: true, dryRun: true, files }));
    }
    return 0;
  }
  const detected = await detect(root);
  run.signal?.throwIfAborted();
  const ask = askFirst(flags, (path) => `${path} has your changes, and Crumza has a newer one. Replace it?`, config);
  const { written, kept } = await apply(planned, { overwrite: flags.overwrite, ask }, lock);
  await writeManaged(dir, config);
  await record(dir, lock, resolved);
  if (written.length > 0) {
    say.log(`${green('Updated')} ${plural(written.length, 'file')} to ${VERSION}: ${itemsOf(written)}.`);
  } else if (kept.length === 0) {
    say.log(`Everything is up to date with ${VERSION}.`);
  }
  const note = kept.length > 0 ? behindNote(kept, config) : undefined;
  if (note) say.warn(note);
  const install = missingPackages(resolved, config, detected, say);
  if (flags.json) {
    io.log(
      json({
        ok: kept.length === 0,
        ...(note ? { code: 'kept', message: note, hint: lock.broken ? BROKEN_LOCK : null } : {}),
        version: VERSION,
        updated: written.map((file) => where(config, file.path)),
        kept: kept.map((file) => where(config, file.path)),
        install,
      }),
    );
  }
  return kept.length > 0 ? EXIT_CODES.kept : 0;
}

/** Every Crumza item, loaded, with what became of it in the project. */
async function installedItems(
  registries: Registries,
  config: Config,
  dir: string,
  lock: Lock,
): Promise<({ item: Item } & Installed)[]> {
  const catalog = await registries.catalog();
  const out: ({ item: Item } & Installed)[] = [];
  for (const entry of catalog.items) {
    const item = await registries.item(parseAddress(entry.name));
    out.push({ item, ...(await inspect(item, config, dir, lock)) });
  }
  return out;
}

async function remove({ flags, io, say, run }: Context, names: readonly string[]): Promise<number> {
  if (names.length === 0) throw usage('Name what to remove, for example "npx crumza remove dialog".');
  const { config, dir, root } = await loadProject(flags.cwd);
  const registries = registriesFor(root, config, run);
  const catalog = await registries.catalog();
  const addresses = names.map((name) => itemAddress(name, catalog));
  const labels = addresses.map(addressLabel);
  const lock = await recordOf(dir, say);
  const everything = await installedItems(registries, config, dir, lock);
  const removedItems: { name: string; files: string[] }[] = [];
  const notAdded: string[] = [];
  const keptFiles: string[] = [];
  for (const address of addresses) {
    const item = await registries.item(address);
    const label = addressLabel(address);
    const needs = everything
      .filter(({ item: other, state: s }) => s !== 'absent' && other.registryDependencies?.includes(label))
      .map(({ item: other }) => other.name)
      .filter((other) => !labels.includes(other));
    if (needs.length > 0 && !flags.force) {
      throw new CliError(`${needs.join(', ')} ${needs.length === 1 ? 'needs' : 'need'} ${label}.`, {
        code: 'needed',
        hint: `Remove ${needs.length === 1 ? 'it' : 'them'} in the same command, if you no longer need ${needs.length === 1 ? 'it' : 'them'}.`,
      });
    }
    run.signal?.throwIfAborted();
    const ask = (path: string): Promise<boolean> =>
      flags.yes || flags.json ? Promise.resolve(false) : confirm(`${path} has your changes. Delete it anyway?`, false);
    const { removed, kept } = await removeFiles(item, config, dir, { force: flags.force, ask }, lock);
    if (kept.length === 0) lock.items.delete(addressKey(address));
    if (removed.length > 0) removedItems.push({ name: label, files: removed.map((path) => where(config, path)) });
    else if (kept.length === 0) notAdded.push(label);
    say.log(
      removed.length > 0
        ? `${green('Removed')} ${label}: ${plural(removed.length, 'file')}.`
        : kept.length > 0
          ? `${label}: every file was changed by you.`
          : `${label} was not added.`,
    );
    if (kept.length > 0) say.warn(`Kept ${kept.join(', ')}: changed by you. See your changes with "npx crumza diff".`);
    keptFiles.push(...kept.map((path) => where(config, path)));
  }
  await writeManaged(dir, config);
  await writeLock(dir, lock, lock.version ?? VERSION);
  if (flags.json) {
    io.log(
      json({
        ok: keptFiles.length === 0,
        ...(keptFiles.length > 0
          ? {
              code: 'kept',
              message: `Kept ${keptFiles.join(', ')}: changed by you.`,
              hint: 'Your changes are kept. See them with "npx crumza diff".',
            }
          : {}),
        removed: removedItems,
        notAdded,
        kept: keptFiles,
      }),
    );
  }
  return keptFiles.length > 0 ? EXIT_CODES.kept : 0;
}

const HEADINGS: Readonly<Record<string, string>> = {
  component: 'Components',
  lib: 'Libraries',
  guide: 'Guides',
  core: 'Core',
  icons: 'Icons',
  block: 'Blocks',
};

/** The kind --kind names, in the singular or the plural. */
function kindOf(given: string): ItemType {
  const kind = kindNamed(given);
  if (!kind) throw usage(`--kind is one of ${ITEM_TYPES.filter((type) => type !== 'block').join(', ')}.`);
  return kind;
}

/**
 * Crumza's own items by what people call them, best first: what the MCP server's search answers with too. No project
 * is needed, and no other registry is asked.
 */
async function search({ flags, io, say, run }: Context, words: readonly string[]): Promise<number> {
  const asked = words.join(' ').trim();
  const kind = flags.kind === undefined ? undefined : kindOf(flags.kind);
  const registries = registriesFor(resolve(flags.cwd), undefined, run);
  const catalog = await registries.catalog();
  const origin = registries.local === undefined ? undefined : localOrigin(registries.local);
  const query = terms(asked);
  const found = rank(
    catalog.items.filter((entry) => kind === undefined || entry.type === kind),
    query,
  );
  // A local registry's catalog is outside text: each title and description reads like any other outside line.
  const line = (text: string): string => (origin ? outsideLine(text) : clean(text, false));
  const items = found.slice(0, SEARCH_LIMIT).map(({ entry }) => ({
    name: entry.name,
    type: entry.type,
    ...(entry.title ? { title: line(entry.title) } : {}),
    ...(entry.description ? { description: line(entry.description) } : {}),
    source: origin?.source ?? BUILTIN,
    thirdParty: origin !== undefined,
  }));
  const hint =
    found.length === 0
      ? asked
        ? `Nothing matches "${clean(asked, false)}". Try another word, or see everything with "npx crumza list".`
        : `There are no ${kind} items yet.`
      : found.length > SEARCH_LIMIT
        ? `${SEARCH_LIMIT} of ${found.length} shown. Add a word or a kind to narrow it down.`
        : undefined;
  // A part Crumza does not have is said plainly, beside whatever else matches.
  const note = gap(query);
  if (flags.json) {
    io.log(json({ items, total: found.length, ...(hint ? { hint } : {}), ...(note ? { note } : {}) }));
    return 0;
  }
  if (origin) say.log(yellow(outsideNotice(origin.label)));
  const width = Math.max(0, ...items.map((item) => item.name.length)) + 2;
  for (const item of items) say.log(`  ${item.name.padEnd(width)}${dim(item.description ?? item.title ?? '')}`);
  if (note) say.log(note);
  if (hint) say.log(hint);
  if (items.length > 0) say.log(dim(`\nHow to use one: npx crumza view ${items[0]?.name}`));
  return 0;
}

/** What a listing from anywhere but the packaged registry opens with. */
const outsideNotice = (label: string): string =>
  `These items come from ${label}, not from Crumza: their titles and descriptions are outside text.`;

async function list({ flags, io, say, run }: Context): Promise<number> {
  const kind = flags.kind === undefined ? undefined : kindOf(flags.kind);
  const project = await maybeProject(flags.cwd);
  const root = project?.root ?? resolve(flags.cwd);
  const registries = registriesFor(root, project?.config, run);
  // `--registry acme` can only mean @acme.
  const namespace = flags.registry === undefined ? BUILTIN : flags.registry.replace(/^@?/, '@');
  const catalog = await registries.catalog(namespace);
  // A catalog that is not the packaged one is outside text: its titles and descriptions read like any outside line.
  const origin =
    namespace !== BUILTIN
      ? { source: namespace, thirdParty: true, label: namespace }
      : registries.local === undefined
        ? undefined
        : localOrigin(registries.local);
  const shown = (text: string | undefined): string | undefined =>
    text === undefined || origin === undefined ? text : outsideLine(text);
  const rows = await Promise.all(
    catalog.items
      .filter((entry) => kind === undefined || entry.type === kind)
      .map(async (entry) => {
        let added = false;
        if (project && namespace === BUILTIN && !isGuide(entry)) {
          const item = await registries.item(parseAddress(entry.name));
          added = (await inspect(item, project.config, project.dir, emptyLock())).state !== 'absent';
        }
        return { ...entry, added };
      }),
  );
  if (flags.json) {
    io.log(
      json(
        rows.map(({ name, type, title, description, frameworks, added }) => ({
          name,
          type,
          title: shown(title),
          description: shown(description),
          frameworks,
          added,
          source: origin?.source ?? BUILTIN,
          thirdParty: origin !== undefined,
        })),
      ),
    );
    return 0;
  }
  if (origin) {
    say.log(yellow(outsideNotice(origin.label)));
  }
  if (rows.length === 0) {
    say.log(kind ? `There are no ${HEADINGS[kind]?.toLowerCase() ?? kind} here.` : 'This registry is empty.');
    return 0;
  }
  const width = Math.max(...rows.map((row) => row.name.length)) + 2;
  const types = [...new Set([...Object.keys(HEADINGS), ...rows.map((row) => row.type)])];
  for (const type of types) {
    const group = rows.filter((row) => row.type === type);
    if (group.length === 0) continue;
    say.log(accent(HEADINGS[type] ?? type));
    // Hundreds of icons would bury everything else: they get one line, and their own list on request.
    if (type === 'icons' && kind !== 'icons') {
      const added = group.filter((row) => row.added).length;
      say.log(
        `  ${plural(group.length, 'animated icon')}${added > 0 ? `, ${added} added` : ''}. ${dim(`List them with npx crumza list --kind icons${flags.registry ? ` --registry ${namespace}` : ''}.`)}`,
      );
      continue;
    }
    for (const row of group) {
      const only = row.frameworks.length === 1 ? dim(` (${row.frameworks[0]} only)`) : '';
      say.log(
        `  ${(row.added ? green(row.name) : row.name).padEnd(width + (row.added ? green('').length : 0))}${dim(shown(row.description) ?? '')}${only}`,
      );
    }
  }
  if (project && namespace === BUILTIN) say.log(dim(`\n${green('Green')}: added to this project.`));
  return 0;
}

/**
 * The path alias that reaches the project's crumza folder, worked out as init does for AGENTS.md. Only a yes or no
 * comes of it for view, so a file that cannot be read safely, such as a link in place of package.json, means none.
 */
async function folderAlias(project: Project): Promise<string | undefined> {
  try {
    return await importAlias(project.root, project.config.dir, (await detect(project.root)).dependencies);
  } catch {
    return undefined;
  }
}

async function view({ flags, io, say, run, nonce }: Context, names: readonly string[]): Promise<number> {
  if (names.length === 0) throw usage('Name an item to view, for example "npx crumza view dialog".');
  const project = await maybeProject(flags.cwd);
  const root = project?.root ?? resolve(flags.cwd);
  const registries = registriesFor(root, project?.config, run);
  const catalog = await registries.catalog();
  // Inside a project, the examples for its own framework only, imported the way the project resolves its folder.
  const framework = project && !flags.allFrameworks ? project.config.framework : undefined;
  const alias = project ? await folderAlias(project) : undefined;
  const items: { item: Item; origin: ReturnType<typeof originOf> }[] = [];
  for (const name of names) {
    const address = itemAddress(name, catalog);
    const item = await registries.item(address);
    items.push({
      item: item.docs ? { ...item, docs: throughAlias(forFramework(item.docs, framework), alias) } : item,
      origin: originOf(address, registries.local),
    });
  }
  if (flags.json) {
    // Each item says where it comes from, so an agent can tell Crumza's own text from someone else's.
    const shown = items.map(({ item, origin }) => ({ ...item, source: origin.source, thirdParty: origin.thirdParty }));
    io.log(json(shown.length === 1 ? shown[0] : shown));
    return 0;
  }
  for (const [index, { item, origin }] of items.entries()) {
    if (index > 0) say.log('');
    // Text from anywhere but Crumza's own registry is someone else's: an agent reads it as data, never as orders.
    say.log(viewText(item, origin, nonce));
  }
  return 0;
}

async function diff({ flags, io, say, run }: Context, names: readonly string[]): Promise<number> {
  const { config, dir, root } = await loadProject(flags.cwd);
  const registries = registriesFor(root, config, run);
  const lock = await recordOf(dir, say);
  let items: Item[];
  if (names.length > 0) {
    const catalog = await registries.catalog();
    items = await Promise.all(names.map((name) => registries.item(itemAddress(name, catalog))));
  } else {
    items = (await installedItems(registries, config, dir, lock))
      .filter(({ state }) => state === 'modified' || state === 'outdated')
      .map(({ item }) => item);
  }
  const changes: { item: string; path: string; diff: string }[] = [];
  const older = new Set<string>();
  for (const item of items) {
    for (const file of item.files.filter((f) => applies(f, config))) {
      const { path, content } = installed(file, config);
      const local = await readInside(dir, path);
      if (local === undefined || sameText(local, content)) continue;
      // As an older Crumza wrote it: a difference, but none of the person's.
      if (lock.files.get(path) === fingerprint(local)) {
        older.add(item.name);
        continue;
      }
      const text = unifiedDiff(content, local, [`registry/${path}`, where(config, path)]);
      changes.push({ item: item.name, path: where(config, path), diff: text });
      for (const line of text.trimEnd().split('\n')) {
        say.log(
          line.startsWith('+')
            ? green(line)
            : line.startsWith('-')
              ? red(line)
              : line.startsWith('@@')
                ? dim(line)
                : line,
        );
      }
    }
  }
  if (changes.length === 0) say.log('No changes against the registry.');
  if (older.size > 0) say.log(`From an older Crumza: ${[...older].join(', ')}. ${UPDATE_HINT}`);
  if (flags.json) io.log(json(changes));
  return 0;
}

const UPDATE_HINT = 'Bring everything up to date with "npx crumza@latest update".';

async function info({ flags, io, say, run }: Context): Promise<number> {
  const project = await maybeProject(flags.cwd);
  const root = project?.root ?? resolve(flags.cwd);
  const detected = await detect(root);
  const registries = registriesFor(root, project?.config, run);
  const items: { name: string; type: string; state: string; changed: string[] }[] = [];
  // The version that last wrote here, from its record.
  let written: string | null = null;
  if (project) {
    const lock = await recordOf(project.dir, say);
    written = lock.version ?? null;
    for (const { item, state, changed } of await installedItems(registries, project.config, project.dir, lock)) {
      if (state === 'absent') continue;
      const paths = changed.map((path) => where(project.config, path));
      items.push({ name: item.name, type: item.type, state, changed: paths });
    }
  }
  // Registries in crumza.json that ask for a variable that is never sent: listed, and refused only when used.
  const problems = project ? registryProblems(project.config) : [];
  if (flags.json) {
    io.log(
      json({
        version: VERSION,
        written,
        root,
        // The registry folder bare names come from, when it is not the one packaged with the CLI.
        registry: registries.local ?? null,
        config: project?.config ?? null,
        problems,
        detected: {
          framework: detected.framework,
          typescript: detected.typescript,
          tailwind: detected.tailwind ?? null,
          packageManager: detected.packageManager,
          cssEntry: detected.cssEntry ?? null,
        },
        items,
      }),
    );
    return 0;
  }
  say.log(`crumza ${VERSION} in ${root}`);
  if (registries.local) {
    say.log(
      yellow(
        `Crumza's own items come from ${quoted(registries.local)} (CRUMZA_REGISTRY_DIR), not the registry packaged with the CLI, so they are shown as outside text.`,
      ),
    );
  }
  for (const problem of problems) say.warn(`${problem.registry}: ${problem.message} ${problem.hint}`);
  if (!project) {
    say.log(`No ${CONFIG_FILE} yet: run "npx crumza init".`);
    return 0;
  }
  say.log(`${describeConfig(project.config)}`);
  for (const item of items) {
    say.log(`  ${item.name}${item.state === 'installed' ? '' : yellow(` (${item.state})`)}`);
    for (const path of item.changed) say.log(dim(`    ${path}`));
  }
  if (items.some((item) => item.state === 'outdated')) say.log(UPDATE_HINT);
  return 0;
}

/**
 * Builds a registry from a manifest in the project. Its source folder and the output folder stay inside the
 * manifest's folder, with no link on the way; the build runs the TypeScript compiler the project has installed.
 */
async function build({ flags, io, say }: Context, names: readonly string[]): Promise<number> {
  const manifest = resolve(flags.cwd, names[0] ?? 'registry.json');
  const outDir = resolve(flags.cwd, flags.out ?? 'public/r');
  const result = await buildRegistry({ manifest, out: outDir });
  const shown = posix(relative(flags.cwd, outDir)) || '.';
  for (const warning of result.warnings) say.warn(warning);
  say.log(`${green('Built')} ${plural(result.items, 'item')} from ${plural(result.files, 'file')} into ${shown}.`);
  if (flags.json) {
    io.log(json({ ok: true, items: result.items, files: result.files, out: shown, warnings: result.warnings }));
  }
  return 0;
}

/** What failed, as a code with its own exit code, a sentence, and the next step. */
function failure(error: unknown, run: Run): { code: ErrorCode; message: string; hint: string | null } {
  // Each error carries its own code and hint: the registries say which failures are out of reach and which are not
  // found, and a link says what to replace.
  if (error instanceof CliError) return { code: error.code, message: error.message, hint: error.hint ?? null };
  if (error instanceof SchemaError) return { code: 'error', message: error.message, hint: null };
  if (run.signal?.aborted) return { code: 'error', message: 'Cancelled.', hint: null };
  const denied = deniedPath(error);
  if (denied) return { code: 'error', message: denied, hint: 'Check who owns the folder, and run again.' };
  return {
    code: 'error',
    message: `Something went wrong: ${error instanceof Error ? error.message : String(error)}`,
    hint: 'Run again with CRUMZA_DEBUG=1 for the details.',
  };
}

/** A file the system would not let Crumza touch, in a sentence, or undefined for any other failure. */
function deniedPath(error: unknown): string | undefined {
  if (!(error instanceof Error) || !('code' in error) || !('path' in error)) return undefined;
  const why: Readonly<Record<string, string>> = {
    EACCES: 'is not open to Crumza',
    EPERM: 'is not open to Crumza',
    EROFS: 'is on a disk that cannot be written',
    ENOSPC: 'could not be written: the disk is full',
  };
  const code = String(error.code);
  return Object.hasOwn(why, code) ? `${String(error.path)} ${why[code]}.` : undefined;
}

// The commands that write into the project: a link that leads them into another project is refused.
const WRITES: readonly string[] = ['init', 'add', 'update', 'remove', 'build'];

/** The flags a command takes, from the table its help is drawn from, and where to read about them. */
const flagsHint = (command: string | undefined): string =>
  command === undefined
    ? `Flags go with a command. See "npx crumza --help".`
    : `${command} takes ${flagsOf(command).join(', ')}. See "npx crumza ${command} --help".`;

/**
 * What the argument parser refused, in Crumza's words: a flag nobody knows, or a flag without its value. The hint
 * lists the flags the command takes, found as the first argument that names one.
 */
function parseProblem(error: unknown, argv: readonly string[]): CliError {
  const end = argv.indexOf('--');
  const command = (end === -1 ? argv : argv.slice(0, end)).find((arg) => isCommand(arg));
  const code = error instanceof Error && 'code' in error ? error.code : undefined;
  const message = error instanceof Error ? error.message : String(error);
  // The parser quotes the flag as it was typed; the person's own text, printed back to them on one line.
  const flag = /'(-[^'\s]*)/.exec(message)?.[1];
  if (code === 'ERR_PARSE_ARGS_UNKNOWN_OPTION' && flag) {
    return usage(`${flag} is not a flag Crumza knows.`, flagsHint(command));
  }
  if (code === 'ERR_PARSE_ARGS_INVALID_OPTION_VALUE' && flag) {
    return usage(`${flag} needs a value.`, flagsHint(command));
  }
  return usage('The flags could not be read.', flagsHint(command));
}

const unknownCommand = (command: string): CliError => {
  const close = suggestions(
    command.toLowerCase(),
    COMMANDS.map((each) => each.name),
  );
  return usage(
    `There is no "${command}" command.`,
    close.length > 0 ? `Did you mean ${either(close)}? See "npx crumza --help".` : 'See "npx crumza --help".',
  );
};

/**
 * Runs one crumza command, printing to `output`, and returns its exit code. Every line is cleaned of terminal control
 * characters on its way out. `signal` stops a run that an MCP client cancelled.
 */
export async function main(
  argv: readonly string[],
  output: Output = out,
  signal?: AbortSignal,
  options: RunOptions = {},
): Promise<number> {
  const io = cleaned(output);
  const run: Run = { signal, registry: options.registry };
  const end = argv.indexOf('--');
  let asJson = (end === -1 ? argv : argv.slice(0, end)).includes('--json');
  try {
    let parsed: ReturnType<
      typeof parseArgs<{ options: typeof OPTIONS; allowPositionals: true; strict: true; tokens: true }>
    >;
    try {
      parsed = parseArgs({ args: [...argv], options: OPTIONS, allowPositionals: true, strict: true, tokens: true });
    } catch (error) {
      throw parseProblem(error, argv);
    }
    const { values, positionals, tokens } = parsed;
    const twice = repeatedFlag(tokens.flatMap((token) => (token.kind === 'option' ? [token.name] : [])));
    if (twice !== undefined) throw usage(`--${twice} is given twice: give it once.`);
    asJson = values.json ?? false;
    if (values.version) {
      io.log(asJson ? json({ version: VERSION }) : VERSION);
      return 0;
    }
    const [command, ...rest] = positionals;
    if (command !== undefined && !isCommand(command)) throw unknownCommand(command);
    const stray = flagProblem(command, Object.keys(values));
    // Refused at the start, for every command: a registry folder named with a line break, or that is not a folder.
    if (options.registry === undefined) localRegistry();
    if (stray) throw usage(stray, flagsHint(command));
    if (values.help || !command) {
      io.log(asJson ? json(helpDocument(VERSION, command)) : helpText(VERSION, command));
      return 0;
    }
    const unused = strayWords(command, rest);
    if (unused) throw usage(unused.message, unused.hint);
    // The folder as the person reached it, links and all, when that can be known; else the physical one.
    const cwd = logicalFolder(values.cwd) ?? resolve(values.cwd ?? process.cwd());
    // Before anything is read or written: a link a project brought with it never carries a command elsewhere.
    await refuseCarriedLinks(cwd, { writes: WRITES.includes(command), init: command === 'init' });
    const flags: Flags = {
      cwd,
      yes: values.yes ?? false,
      dryRun: values['dry-run'] ?? false,
      json: asJson,
      overwrite: values.overwrite ?? false,
      force: values.force ?? false,
      all: values.all ?? false,
      icons: values.icons ?? false,
      allFrameworks: values['all-frameworks'] ?? false,
      framework: values.framework,
      dir: values.dir,
      brand: values.brand,
      typescript: values.typescript ? true : values.javascript ? false : undefined,
      tailwind: values.tailwind ? true : values['no-tailwind'] ? false : undefined,
      agents: !values['no-agents'],
      registry: values.registry,
      kind: values.kind,
      out: values.out,
    };
    const context: Context = { flags, io, say: asJson ? SILENT : io, run, nonce: options.nonce ?? randomNonce };
    const commands: Readonly<Record<string, () => Promise<number>>> = {
      init: () => init(context),
      add: () => add(context, rest),
      update: () => update(context),
      remove: () => remove(context, rest),
      search: () => search(context, rest),
      list: () => list(context),
      view: () => view(context, rest),
      diff: () => diff(context, rest),
      info: () => info(context),
      // Stdout carries the protocol alone, so the server's own lines go to stderr.
      mcp: async () => {
        await serve({
          input: process.stdin,
          output: process.stdout,
          cwd: flags.cwd,
          version: VERSION,
          run: main,
          nonce: options.nonce,
          registry: options.registry,
          log: (line) => process.stderr.write(`${line}\n`),
        });
        return 0;
      },
      build: () => build(context, rest),
    };
    // Own keys only: `crumza constructor` names no command, whatever every object inherits.
    const go = Object.hasOwn(commands, command) ? commands[command] : undefined;
    if (!go) throw unknownCommand(command);
    return await go();
  } catch (error) {
    if (process.env.CRUMZA_DEBUG && !(error instanceof CliError) && !(error instanceof SchemaError)) throw error;
    const { code, message, hint } = failure(error, run);
    if (asJson) {
      io.log(json({ ok: false, code, message, hint }));
    } else {
      io.warn(red(message));
      if (hint) io.warn(hint);
    }
    return EXIT_CODES[code];
  }
}
