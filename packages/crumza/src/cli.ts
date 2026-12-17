import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import pkg from '../package.json' with { type: 'json' };
import { agentFiles, agentsSection, writeAgents } from './agents.ts';
import { buildRegistry } from './build.ts';
import { unifiedDiff } from './diff.ts';
import { applies, apply, installed, type Planned, plan, removeFiles, state } from './install.ts';
import { INDEX_CSS, writeManaged } from './managed.ts';
import { serve } from './mcp.ts';
import { CONFIG_FILE, detect, installCommand, posix, readProject, specifier, wireCss, writeConfig } from './project.ts';
import {
  type Address,
  addressKey,
  addressLabel,
  BUILTIN,
  parseAddress,
  projectEnv,
  Registries,
  resolveTree,
} from './registry.ts';
import { type Config, type Framework, type Item, SchemaError } from './schema.ts';
import { tailwindCss, themeCss } from './theme.ts';
import { accent, CliError, confirm, dim, green, type Output, console_ as out, red, yellow } from './ui.ts';

export const VERSION: string = pkg.version;

const HELP = `${accent('crumza')} ${VERSION}: add Crumza components to your project as source you own.

${accent('Commands')}
  init                    set up crumza.json, the core and your brand
  add <items...>          add components, blocks or icons, with what they need
  remove <items...>       take items out again
  list                    what you can add, and what is added
  view <item>             how to use an item, then what it holds
  diff [items...]         your changes against the registry's copy
  info                    the project as Crumza sees it
  mcp                     a server that lets coding agents search, view and add
  build [registry.json]   build a registry others can add from

${accent('Options')}
  --cwd <dir>             run in another folder
  -y, --yes               take the defaults and ask nothing
  --dry-run               show what would change, and change nothing
  --json                  output for scripts and agents (list, view, info)
  -h, --help              this help
  -v, --version           the version

${accent('init')}   --framework react|html   --dir <path>   --brand <#hex|plain>   --typescript | --javascript
         --tailwind (also give your brand to Tailwind)   --no-agents (leave AGENTS.md alone)   --force
${accent('add')}    --all   --overwrite
${accent('remove')} --force
${accent('list')}   --registry <@namespace>
${accent('build')}  --out <dir>

Items: a name (${dim('button')}), a name from another registry (${dim('@acme/chart')}), a URL or a .json file.`;

interface Flags {
  readonly cwd: string;
  readonly yes: boolean;
  readonly dryRun: boolean;
  readonly json: boolean;
  readonly overwrite: boolean;
  readonly force: boolean;
  readonly all: boolean;
  readonly framework?: string | undefined;
  readonly dir?: string | undefined;
  readonly brand?: string | undefined;
  readonly typescript?: boolean | undefined;
  readonly tailwind?: boolean | undefined;
  /** Whether init writes its section into AGENTS.md. */
  readonly agents: boolean;
  readonly registry?: string | undefined;
  readonly out?: string | undefined;
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? '' : 's'}`;

async function init(flags: Flags, io: Output): Promise<void> {
  const root = resolve(flags.cwd);
  if (existsSync(join(root, CONFIG_FILE)) && !flags.force) {
    throw new CliError(
      `${CONFIG_FILE} is already here. Add components with "npx crumza add", or use --force to start over.`,
    );
  }
  if (flags.framework !== undefined && flags.framework !== 'react' && flags.framework !== 'html') {
    throw new CliError('--framework is react or html.');
  }
  const plain = flags.brand?.toLowerCase() === 'plain';
  if (flags.brand !== undefined && !plain && !HEX.test(flags.brand)) {
    throw new CliError('--brand is a hex colour, like #245c46, or plain for black and white.');
  }
  const detected = await detect(root);
  const config: Config = {
    framework: (flags.framework as Framework | undefined) ?? detected.framework,
    typescript: flags.typescript ?? detected.typescript,
    dir: posix(flags.dir ?? detected.dir),
  };
  io.log(
    `Crumza for ${config.framework === 'react' ? 'React' : 'plain HTML'}, in ${config.typescript ? 'TypeScript' : 'JavaScript'}, ` +
      `in ${accent(config.dir)}.`,
  );
  const tailwind = flags.tailwind === true;
  // How to use Crumza here, for coding agents, in AGENTS.md (and CLAUDE.md, when there is one).
  const section = agentsSection(config, tailwind || existsSync(join(root, config.dir, 'tailwind.css')));
  if (flags.dryRun) {
    io.log(`Would write ${CONFIG_FILE}, the core and your brand in ${config.dir}/theme.css.`);
    if (flags.agents) io.log(`And this, in ${(await agentFiles(root)).join(' and ')}:\n\n${section}`);
    return;
  }
  if (!flags.yes && !(await confirm('Set it up here?', true))) return;

  await writeConfig(root, config);
  const dir = join(root, config.dir);
  const registries = new Registries({ root, config, env: await projectEnv(root) });
  const resolved = await resolveTree([parseAddress('core')], registries);
  await apply(await plan(resolved, config, dir), { overwrite: flags.force, ask: async () => false });
  const themePath = join(dir, 'theme.css');
  if (!existsSync(themePath) || flags.force) {
    await mkdir(dir, { recursive: true });
    const brand = plain ? 'plain' : flags.brand ? `#${flags.brand.replace('#', '').toLowerCase()}` : undefined;
    await writeFile(themePath, themeCss(brand));
  }
  // Crumza is plain CSS and needs nothing else. A project that already has Tailwind 4 gets the layer order that keeps
  // the two apart; the bridge that gives the brand to Tailwind's theme comes only with --tailwind.
  const entryText = detected.cssEntry ? await readFile(join(root, detected.cssEntry), 'utf8') : '';
  const hasTailwind =
    (detected.tailwind !== undefined && detected.tailwind >= 4) || /@import\s+["']tailwindcss["']/.test(entryText);
  const tailwindPath = join(dir, 'tailwind.css');
  if (tailwind && (!existsSync(tailwindPath) || flags.force)) await writeFile(tailwindPath, tailwindCss());
  await writeManaged(dir, config);
  io.log(`${green('Done.')} ${CONFIG_FILE}, the core and your brand in ${config.dir}/theme.css.`);
  if (tailwind) {
    io.log(
      `Your brand is in Tailwind too, from ${config.dir}/tailwind.css: ${dim('bg-primary, text-ink-2, bg-fill-1, rounded-lg')}.`,
    );
  }

  const indexPath = join(dir, INDEX_CSS);
  if (detected.cssEntry) {
    const entry = join(root, detected.cssEntry);
    const text = await readFile(entry, 'utf8');
    const wired = wireCss(text, specifier(entry, indexPath), tailwind || hasTailwind ? 4 : undefined);
    if (wired !== undefined) {
      await writeFile(entry, wired);
      io.log(`Imported ${INDEX_CSS} in ${detected.cssEntry}.`);
    }
  } else {
    io.log(`Import ${accent(posix(relative(root, indexPath)))} once, at the root of your app.`);
  }
  if (detected.tailwind !== undefined && detected.tailwind < 4) {
    io.warn(
      "Tailwind 3's preflight sits outside every layer and restyles Crumza's controls. Move to Tailwind 4, or turn preflight off.",
    );
  }
  if (config.framework === 'html') {
    io.log(
      `Then wire the behaviours: ${dim(`import { enhance } from './${config.dir}/enhance${config.typescript ? '' : '.js'}'; enhance();`)}`,
    );
  }
  if (flags.agents) {
    const files = await writeAgents(root, section);
    io.log(`${files.join(' and ')} ${files.length === 1 ? 'tells' : 'tell'} coding agents how to use Crumza here.`);
  }
  io.log(`Next: ${accent('npx crumza add button')}, or see everything with ${accent('npx crumza list')}.`);
}

async function addresses(
  names: readonly string[],
  all: boolean,
  registries: Registries,
  config: Config,
): Promise<Address[]> {
  if (all) {
    const catalog = await registries.catalog();
    return catalog.items
      .filter(
        (entry) =>
          (entry.type === 'component' || entry.type === 'icons') && entry.frameworks.includes(config.framework),
      )
      .map((entry) => parseAddress(entry.name));
  }
  if (names.length === 0) {
    throw new CliError(
      'Name what to add, for example "npx crumza add button dialog". "npx crumza list" shows everything.',
    );
  }
  return names.map(parseAddress);
}

const STATUS: Record<Planned['status'], string> = { create: 'new', same: 'unchanged', changed: 'changed by you' };

async function add(names: readonly string[], flags: Flags, io: Output): Promise<void> {
  const project = await readProject(flags.cwd);
  const { config, dir, root } = project;
  const registries = new Registries({ root, config, env: await projectEnv(root) });
  const wanted = await addresses(names, flags.all, registries, config);
  const asked = new Set(wanted.map(addressKey));
  // An item with files, none of them for this framework. Asked for by name it is refused; needed by another item it
  // is passed over, since only the other framework's files need it.
  const empty = (item: Item): boolean => item.files.length > 0 && !item.files.some((f) => applies(f, config));
  const tree = await resolveTree(wanted, registries);
  const unusable = tree.filter(({ address, item }) => asked.has(addressKey(address)) && empty(item));
  if (unusable.length > 0) {
    throw new CliError(
      `${unusable.map(({ address }) => addressLabel(address)).join(', ')} ${unusable.length === 1 ? 'has' : 'have'} nothing for ${config.framework} projects.`,
    );
  }
  const resolved = tree.filter(({ item }) => !empty(item));
  const planned = await plan(resolved, config, dir);
  if (flags.dryRun) {
    for (const file of planned) io.log(`${STATUS[file.status].padEnd(15)} ${posix(join(config.dir, file.path))}`);
    return;
  }
  const { written, kept } = await apply(planned, {
    overwrite: flags.overwrite,
    ask: (file) =>
      flags.yes
        ? Promise.resolve(false)
        : confirm(`${posix(join(config.dir, file.path))} has your changes. Replace it?`, false),
  });
  await writeManaged(dir, config);

  const added = resolved
    .filter(({ address }) => flags.all || asked.has(addressKey(address)))
    .map(({ address }) => addressLabel(address));
  io.log(
    written.length === 0 && kept.length === 0
      ? `Already added: ${added.join(', ')}.`
      : `${green('Added')} ${added.join(', ')}: ${plural(written.length, 'file')} written.`,
  );
  if (!flags.all) for (const file of written) io.log(dim(`  ${posix(join(config.dir, file.path))}`));
  if (kept.length > 0) {
    io.warn(`Kept your changes in ${kept.map((f) => f.path).join(', ')}. Use --overwrite to replace them.`);
  }
  const detected = await detect(root);
  const needed = [...new Set(resolved.flatMap(({ item }) => item.dependencies ?? []))];
  const missing = needed.filter((dep) => !(dep.replace(/(?<=.)@.*$/, '') in detected.dependencies));
  if (config.framework === 'react' && !('react' in detected.dependencies)) missing.unshift('react', 'react-dom');
  if (missing.length > 0) io.warn(`Install what these need: ${installCommand(detected.packageManager, missing)}`);
  const documented = flags.all
    ? []
    : resolved
        .filter(({ address, item }) => item.docs && asked.has(addressKey(address)))
        .map(({ address }) => addressLabel(address));
  if (documented.length > 0) {
    io.log(
      `How to use ${documented.length === 1 ? 'it' : 'them'}: ${accent(`npx crumza view ${documented.join(' ')}`)}`,
    );
  }
}

/** Every Crumza item, loaded, with whether it is in the project. */
async function installedItems(
  registries: Registries,
  config: Config,
  dir: string,
): Promise<{ item: Item; state: string }[]> {
  const catalog = await registries.catalog();
  const out: { item: Item; state: string }[] = [];
  for (const entry of catalog.items) {
    const item = await registries.item(parseAddress(entry.name));
    out.push({ item, state: await state(item, config, dir) });
  }
  return out;
}

async function remove(names: readonly string[], flags: Flags, io: Output): Promise<void> {
  if (names.length === 0) throw new CliError('Name what to remove, for example "npx crumza remove dialog".');
  const { config, dir, root } = await readProject(flags.cwd);
  const registries = new Registries({ root, config, env: await projectEnv(root) });
  const everything = await installedItems(registries, config, dir);
  for (const name of names) {
    const address = parseAddress(name);
    const item = await registries.item(address);
    const label = addressLabel(address);
    const needs = everything
      .filter(({ item: other, state: s }) => s !== 'absent' && other.registryDependencies?.includes(label))
      .map(({ item: other }) => other.name)
      .filter((other) => !names.includes(other));
    if (needs.length > 0 && !flags.force) {
      throw new CliError(
        `${needs.join(', ')} ${needs.length === 1 ? 'needs' : 'need'} ${label}. Remove ${needs.length === 1 ? 'it' : 'them'} too, or use --force.`,
      );
    }
    const { removed, kept } = await removeFiles(item, config, dir, {
      force: flags.force,
      ask: (path) =>
        flags.yes ? Promise.resolve(false) : confirm(`${path} has your changes. Delete it anyway?`, false),
    });
    io.log(
      removed.length > 0
        ? `${green('Removed')} ${label}: ${plural(removed.length, 'file')}.`
        : `${label} was not added.`,
    );
    if (kept.length > 0) io.warn(`Kept ${kept.join(', ')}: changed by you. Use --force to delete.`);
  }
  await writeManaged(dir, config);
}

async function list(flags: Flags, io: Output): Promise<void> {
  const project = await readProject(flags.cwd).catch(() => undefined);
  const root = project?.root ?? resolve(flags.cwd);
  const registries = new Registries({ root, config: project?.config, env: await projectEnv(root) });
  const namespace = flags.registry ?? BUILTIN;
  const catalog = await registries.catalog(namespace);
  const rows = await Promise.all(
    catalog.items.map(async (entry) => {
      let added = false;
      if (project && namespace === BUILTIN) {
        const item = await registries.item(parseAddress(entry.name));
        added = (await state(item, project.config, project.dir)) !== 'absent';
      }
      return { ...entry, added };
    }),
  );
  if (flags.json) {
    io.log(
      JSON.stringify(
        rows.map(({ name, type, title, description, frameworks, added }) => ({
          name,
          type,
          title,
          description,
          frameworks,
          added,
        })),
        null,
        2,
      ),
    );
    return;
  }
  const width = Math.max(...rows.map((row) => row.name.length)) + 2;
  for (const type of ['component', 'block', 'icons', 'lib', 'core'] as const) {
    const group = rows.filter((row) => row.type === type);
    if (group.length === 0) continue;
    io.log(accent({ component: 'Components', block: 'Blocks', icons: 'Icons', lib: 'Libraries', core: 'Core' }[type]));
    for (const row of group) {
      const only = row.frameworks.length === 1 ? dim(` (${row.frameworks[0]} only)`) : '';
      io.log(
        `  ${(row.added ? green(row.name) : row.name).padEnd(width + (row.added ? green('').length : 0))}${dim(row.description ?? '')}${only}`,
      );
    }
  }
  if (project) io.log(dim(`\n${green('Green')}: added to this project.`));
}

async function view(names: readonly string[], flags: Flags, io: Output): Promise<void> {
  if (names.length === 0) throw new CliError('Name an item to view, for example "npx crumza view dialog".');
  const project = await readProject(flags.cwd).catch(() => undefined);
  const root = project?.root ?? resolve(flags.cwd);
  const registries = new Registries({ root, config: project?.config, env: await projectEnv(root) });
  for (const name of names) {
    const item = await registries.item(parseAddress(name));
    if (flags.json) {
      io.log(JSON.stringify(item, null, 2));
      continue;
    }
    // How to use it first, in Markdown, then what it holds.
    if (item.docs) io.log(`${item.docs.trimEnd()}\n`);
    io.log(`${accent(item.title ?? item.name)} ${dim(`(${item.type})`)}`);
    if (item.description) io.log(item.description);
    if (item.registryDependencies?.length) io.log(`Needs: ${item.registryDependencies.join(', ')}`);
    if (item.dependencies?.length) io.log(`npm: ${item.dependencies.join(', ')}`);
    for (const file of item.files) io.log(`  ${file.path}${file.framework ? dim(` (${file.framework})`) : ''}`);
  }
}

async function diff(names: readonly string[], flags: Flags, io: Output): Promise<void> {
  const { config, dir, root } = await readProject(flags.cwd);
  const registries = new Registries({ root, config, env: await projectEnv(root) });
  const items =
    names.length > 0
      ? await Promise.all(names.map((name) => registries.item(parseAddress(name))))
      : (await installedItems(registries, config, dir))
          .filter(({ state: s }) => s === 'modified')
          .map(({ item }) => item);
  let any = false;
  for (const item of items) {
    for (const file of item.files.filter((f) => applies(f, config))) {
      const { path, content } = installed(file, config);
      const local = await readFile(join(dir, path), 'utf8').catch(() => undefined);
      if (local === undefined || local === content) continue;
      any = true;
      for (const line of unifiedDiff(content, local, [`registry/${path}`, `${config.dir}/${path}`])
        .trimEnd()
        .split('\n')) {
        io.log(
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
  if (!any) io.log('No changes against the registry.');
}

async function info(flags: Flags, io: Output): Promise<void> {
  const project = await readProject(flags.cwd).catch(() => undefined);
  const root = project?.root ?? resolve(flags.cwd);
  const detected = await detect(root);
  const registries = new Registries({ root, config: project?.config, env: await projectEnv(root) });
  const items = project
    ? (await installedItems(registries, project.config, project.dir))
        .filter(({ state: s }) => s !== 'absent')
        .map(({ item, state: s }) => ({ name: item.name, type: item.type, state: s }))
    : [];
  const report = {
    version: VERSION,
    root,
    config: project?.config ?? null,
    detected: {
      framework: detected.framework,
      typescript: detected.typescript,
      tailwind: detected.tailwind ?? null,
      packageManager: detected.packageManager,
      cssEntry: detected.cssEntry ?? null,
    },
    items,
  };
  if (flags.json) {
    io.log(JSON.stringify(report, null, 2));
    return;
  }
  io.log(`crumza ${VERSION} in ${root}`);
  if (!project) {
    io.log(`No ${CONFIG_FILE} yet: run "npx crumza init".`);
    return;
  }
  io.log(
    `${project.config.framework}, ${project.config.typescript ? 'TypeScript' : 'JavaScript'}, folder ${project.config.dir}`,
  );
  for (const item of items) io.log(`  ${item.name}${item.state === 'installed' ? '' : yellow(` (${item.state})`)}`);
}

async function build(names: readonly string[], flags: Flags, io: Output): Promise<void> {
  const manifest = resolve(flags.cwd, names[0] ?? 'registry.json');
  const outDir = resolve(flags.cwd, flags.out ?? 'public/r');
  const result = await buildRegistry({ manifest, out: outDir });
  for (const warning of result.warnings) io.warn(warning);
  io.log(
    `${green('Built')} ${plural(result.items, 'item')} from ${plural(result.files, 'file')} into ${posix(relative(flags.cwd, outDir)) || '.'}.`,
  );
}

export async function main(argv: readonly string[], io: Output = out): Promise<number> {
  let parsed: ReturnType<typeof parseArgs<{ options: typeof OPTIONS; allowPositionals: true; strict: true }>>;
  try {
    parsed = parseArgs({ args: [...argv], options: OPTIONS, allowPositionals: true, strict: true });
  } catch (error) {
    io.warn(`${error instanceof Error ? error.message : String(error)}. See "npx crumza --help".`);
    return 1;
  }
  const { values, positionals } = parsed;
  if (values.version) {
    io.log(VERSION);
    return 0;
  }
  const [command, ...rest] = positionals;
  if (values.help || !command) {
    io.log(HELP);
    return 0;
  }
  const flags: Flags = {
    cwd: resolve(values.cwd ?? process.cwd()),
    yes: values.yes ?? false,
    dryRun: values['dry-run'] ?? false,
    json: values.json ?? false,
    overwrite: values.overwrite ?? false,
    force: values.force ?? false,
    all: values.all ?? false,
    framework: values.framework,
    dir: values.dir,
    brand: values.brand,
    typescript: values.typescript ? true : values.javascript ? false : undefined,
    tailwind: values.tailwind ? true : values['no-tailwind'] ? false : undefined,
    agents: !values['no-agents'],
    registry: values.registry,
    out: values.out,
  };
  const commands: Record<string, () => Promise<void>> = {
    init: () => init(flags, io),
    add: () => add(rest, flags, io),
    remove: () => remove(rest, flags, io),
    list: () => list(flags, io),
    view: () => view(rest, flags, io),
    diff: () => diff(rest, flags, io),
    info: () => info(flags, io),
    // Stdout carries the protocol alone, so the server's own lines go to stderr.
    mcp: () =>
      serve({
        input: process.stdin,
        output: process.stdout,
        cwd: flags.cwd,
        version: VERSION,
        run: main,
        log: (line) => process.stderr.write(`${line}\n`),
      }),
    build: () => build(rest, flags, io),
  };
  const run = commands[command];
  if (!run) {
    io.warn(`There is no "${command}" command. See "npx crumza --help".`);
    return 1;
  }
  try {
    await run();
    return 0;
  } catch (error) {
    if (error instanceof CliError || error instanceof SchemaError) {
      io.warn(red(error.message));
      return 1;
    }
    if (process.env.CRUMZA_DEBUG) throw error;
    io.warn(red(`Something went wrong: ${error instanceof Error ? error.message : String(error)}`));
    io.warn('Run again with CRUMZA_DEBUG=1 for the details.');
    return 1;
  }
}

const OPTIONS = {
  cwd: { type: 'string' },
  yes: { type: 'boolean', short: 'y' },
  'dry-run': { type: 'boolean' },
  json: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
  overwrite: { type: 'boolean' },
  force: { type: 'boolean' },
  all: { type: 'boolean' },
  framework: { type: 'string' },
  dir: { type: 'string' },
  brand: { type: 'string' },
  typescript: { type: 'boolean' },
  javascript: { type: 'boolean' },
  tailwind: { type: 'boolean' },
  'no-tailwind': { type: 'boolean' },
  'no-agents': { type: 'boolean' },
  registry: { type: 'string' },
  out: { type: 'string' },
} as const;
