// The command line, written once: the parser takes its options from here, and the text help and the JSON help an
// agent reads are both drawn from the same table, so none of the three can drift from the others.
import { quoted } from './schema.ts';
import { accent, dim, type ErrorCode, EXIT_CODES } from './ui.ts';

interface Flag {
  readonly type: 'boolean' | 'string';
  readonly short?: string;
  /** What the value looks like, for a flag that takes one. */
  readonly value?: string;
  readonly about: string;
}

/** Every flag the CLI takes, as `parseArgs` reads it, with what it does. */
export const OPTIONS = {
  cwd: { type: 'string', value: '<dir>', about: 'Run in another folder.' },
  yes: { type: 'boolean', short: 'y', about: 'Take the defaults and ask nothing.' },
  'dry-run': { type: 'boolean', about: 'Show what would change, and change nothing.' },
  json: {
    type: 'boolean',
    about: 'One JSON document on stdout, for scripts and agents, errors too. With --help, or alone, the help as JSON.',
  },
  help: { type: 'boolean', short: 'h', about: 'This help, or a command\'s with "crumza <command> --help".' },
  version: { type: 'boolean', short: 'v', about: 'The version.' },
  overwrite: { type: 'boolean', about: 'Replace files you changed, which are otherwise kept.' },
  force: { type: 'boolean', about: 'init: start over where crumza.json already is. remove: delete files you changed.' },
  all: { type: 'boolean', about: 'Add every component and library.' },
  icons: { type: 'boolean', about: 'Add every icon.' },
  'all-frameworks': { type: 'boolean', about: 'In a project, keep the examples for the other framework too.' },
  framework: { type: 'string', value: 'react|html', about: 'The framework; read from package.json by default.' },
  dir: {
    type: 'string',
    value: '<path>',
    about: 'Where Crumza goes, a folder of its own inside the project: src/crumza, or crumza without src.',
  },
  brand: { type: 'string', value: '<#hex|plain>', about: 'Your brand colour, or plain for black and white.' },
  typescript: { type: 'boolean', about: 'Write TypeScript; read from tsconfig.json or package.json by default.' },
  javascript: { type: 'boolean', about: 'Write JavaScript.' },
  tailwind: { type: 'boolean', about: 'Also give your brand to Tailwind 4, in tailwind.css.' },
  'no-tailwind': { type: 'boolean', about: 'Leave Tailwind out, as without --tailwind.' },
  'no-agents': { type: 'boolean', about: 'Leave AGENTS.md and CLAUDE.md alone.' },
  registry: { type: 'string', value: '<@namespace>', about: 'List another registry from crumza.json.' },
  kind: { type: 'string', value: 'component|icons|lib|guide', about: 'Only items of this kind.' },
  out: { type: 'string', value: '<dir>', about: 'Where the registry goes, inside the project; public/r by default.' },
} as const;

export type FlagName = keyof typeof OPTIONS;

interface Argument {
  readonly name: string;
  readonly required: boolean;
  /** Takes any number. */
  readonly many: boolean;
  readonly about: string;
}

interface Command {
  readonly name: string;
  readonly summary: string;
  readonly arguments: readonly Argument[];
  readonly flags: readonly FlagName[];
}

const ITEMS =
  'A name (button), a guide (guide-theming), a name from another registry (@acme/chart), a URL or a .json file. ' +
  "Names take any case, and the docs' page names work too (text-field).";

const items = (required: boolean, about = 'The items.'): Argument => ({ name: 'items', required, many: true, about });

/** The flags every command takes. */
export const GLOBAL_FLAGS: readonly FlagName[] = ['cwd', 'yes', 'dry-run', 'json', 'help', 'version'];

/** Every command, in the order the help lists them. */
export const COMMANDS: readonly Command[] = [
  {
    name: 'init',
    summary: 'Set up crumza.json, the core and your brand.',
    arguments: [],
    flags: ['framework', 'dir', 'brand', 'typescript', 'javascript', 'tailwind', 'no-tailwind', 'no-agents', 'force'],
  },
  {
    name: 'add',
    summary: 'Add components, libraries or icons, with what they need.',
    arguments: [items(false, `What to add. ${ITEMS}`)],
    flags: ['all', 'icons', 'overwrite'],
  },
  {
    name: 'update',
    summary: 'Bring everything Crumza wrote here up to this version. Files you changed are kept.',
    arguments: [],
    flags: ['overwrite'],
  },
  { name: 'remove', summary: 'Take items out again.', arguments: [items(true)], flags: ['force'] },
  {
    name: 'search',
    summary: 'Find items by what they do, such as dropdown or loading.',
    arguments: [{ name: 'words', required: false, many: true, about: 'What you are looking for, in your own words.' }],
    flags: ['kind'],
  },
  { name: 'list', summary: 'What you can add, and what is added.', arguments: [], flags: ['kind', 'registry'] },
  {
    name: 'view',
    summary: 'How to use an item, or a guide such as guide-theming.',
    arguments: [items(true, `What to view. ${ITEMS}`)],
    flags: ['all-frameworks'],
  },
  {
    name: 'diff',
    summary: "Your changes against the registry's copy.",
    arguments: [items(false, 'The items; every item you changed without them.')],
    flags: [],
  },
  { name: 'info', summary: 'The project as Crumza sees it.', arguments: [], flags: [] },
  { name: 'mcp', summary: 'A server that lets coding agents search, view and add.', arguments: [], flags: [] },
  {
    name: 'build',
    summary: 'Build a registry others can add from. Runs the TypeScript compiler installed in the project.',
    arguments: [
      { name: 'registry.json', required: false, many: false, about: 'The source manifest; registry.json by default.' },
    ],
    flags: ['out'],
  },
];

/** What each error code means, beside its exit code. */
const WHEN: Readonly<Record<ErrorCode, string>> = {
  usage: 'A wrong command, flag or value.',
  'not-found': 'No such item, registry or file.',
  network: 'A registry could not be reached, or sent too much.',
  kept: 'Files you changed were kept.',
  'no-project': 'There is no crumza.json here or above.',
  'invalid-config': 'crumza.json holds something the CLI cannot use.',
  exists: 'crumza.json is already here, set up differently.',
  needed: 'Another item needs what you asked to remove.',
  link: 'A link, or something other than a plain file, is where Crumza would read or write.',
  error: 'Anything else that failed.',
};

const flagName = (name: FlagName): string => `--${name}`;

const flagDoc = (name: FlagName): { name: string; short: string | null; value: string | null; about: string } => {
  const flag: Flag = OPTIONS[name];
  return {
    name: flagName(name),
    short: flag.short === undefined ? null : `-${flag.short}`,
    value: flag.value ?? null,
    about: flag.about,
  };
};

const find = (name: string): Command | undefined => COMMANDS.find((command) => command.name === name);

/** The flags `command` takes, its own then those of every command, as `--name`, in the order its help lists them. */
export const flagsOf = (command: string): string[] => [...(find(command)?.flags ?? []), ...GLOBAL_FLAGS].map(flagName);

/** Whether `name` is a command. */
export const isCommand = (name: string): boolean => find(name) !== undefined;

// Flags that say opposite things: never both in one run.
const OPPOSITES: readonly (readonly [FlagName, FlagName])[] = [
  ['tailwind', 'no-tailwind'],
  ['typescript', 'javascript'],
];

/** The first flag that takes a value and is given more than once, or undefined: which one was meant is unclear. */
export function repeatedFlag(given: readonly string[]): string | undefined {
  const values = given.filter((name) => Object.hasOwn(OPTIONS, name) && OPTIONS[name as FlagName].type === 'string');
  return values.find((name, at) => values.indexOf(name) !== at);
}

/**
 * Why these flags do not fit `command`, or undefined: a flag the command's help does not list, or two that say
 * opposite things. Drawn from the same table as the help, so a flag works exactly where the help says it does.
 */
export function flagProblem(command: string | undefined, given: readonly string[]): string | undefined {
  const allowed = new Set<string>([...GLOBAL_FLAGS, ...(command === undefined ? [] : (find(command)?.flags ?? []))]);
  const stray = given.find((name) => !allowed.has(name));
  if (stray !== undefined) {
    return command === undefined
      ? `--${stray} goes with a command, not on its own.`
      : `--${stray} is not a flag of ${command}.`;
  }
  const both = OPPOSITES.find(([a, b]) => given.includes(a) && given.includes(b));
  return both ? `--${both[0]} and --${both[1]} say opposite things: give one of them.` : undefined;
}

// Where a word goes instead, for the commands that take none.
const INSTEAD: Readonly<Record<string, (words: string) => string>> = {
  init: () => 'init sets up the folder it runs in: go there first, or name it with --cwd.',
  update: () => 'update brings all of it up to date together, since the parts share code.',
  list: (words) => `To look for a part, run "npx crumza search ${words}".`,
  info: (words) => `To read about an item, run "npx crumza view ${words}".`,
};

/**
 * Why these words do not fit `command`, or undefined: it takes none, or fewer. A word passed over in silence would
 * have `init my-app` set up the wrong folder.
 */
export function strayWords(
  command: string,
  words: readonly string[],
): { readonly message: string; readonly hint: string } | undefined {
  const takes = find(command)?.arguments ?? [];
  const extra = takes.some((arg) => arg.many) ? [] : words.slice(takes.length);
  if (extra.length === 0) return undefined;
  const shown = extra.map(quoted).join(' ');
  const plain = extra.every((word) => /^[\w@/.-]+$/.test(word)) ? extra.join(' ') : '<name>';
  return {
    message: `${command} takes ${takes.length === 0 ? 'no names' : `only ${takes.map((arg) => arg.name).join(', ')}`}: ${shown} ${extra.length === 1 ? 'was' : 'were'} not used, and nothing was done.`,
    hint: INSTEAD[command]?.(plain) ?? `See "npx crumza ${command} --help".`,
  };
}

/** The help as one JSON document: every command, or only `command`, the flags, the exit codes and the error shape. */
export function helpDocument(version: string, command?: string): Record<string, unknown> {
  const commands = command === undefined ? COMMANDS : COMMANDS.filter((each) => each.name === command);
  return {
    name: 'crumza',
    version,
    usage: 'crumza <command> [arguments] [flags]',
    commands: commands.map((each) => ({
      name: each.name,
      summary: each.summary,
      arguments: each.arguments,
      flags: each.flags.map(flagDoc),
    })),
    flags: GLOBAL_FLAGS.map(flagDoc),
    items: ITEMS,
    exitCodes: [
      { code: null, exit: 0, when: 'Done.' },
      ...(Object.keys(WHEN) as ErrorCode[]).map((code) => ({ code, exit: EXIT_CODES[code], when: WHEN[code] })),
    ],
    error: {
      ok: false,
      code: 'One of the codes in exitCodes.',
      message: 'What went wrong, in a sentence.',
      hint: 'The next step, in a sentence, or null.',
    },
  };
}

const row = (left: string, right: string, width: number): string => `  ${left.padEnd(width - 2)}${right}`;

/** A flag as written on the command line: `--kind component|icons|lib|guide`. */
const written = (name: FlagName): string => {
  const flag: Flag = OPTIONS[name];
  return `${flagName(name)}${flag.value ? ` ${flag.value}` : ''}`;
};

const flagRow = (name: FlagName): string => {
  const flag: Flag = OPTIONS[name];
  return row(`${flag.short ? `-${flag.short}, ` : ''}${written(name)}`, flag.about, 30);
};

const usageOf = (command: Command): string =>
  [
    command.name,
    ...command.arguments.map((arg) => {
      const name = `${arg.name}${arg.many ? '...' : ''}`;
      return arg.required ? `<${name}>` : `[${name}]`;
    }),
  ].join(' ');

/** Words after `lead`, three spaces apart, wrapped under `indent` so no line runs past 120 characters. */
function wrapped(lead: string, words: readonly string[], indent: number): string[] {
  const lines: string[] = [];
  let line = lead;
  for (const word of words) {
    const next = line === lead ? `${line} ${word}` : `${line}   ${word}`;
    if (next.length > 120 && line !== lead) {
      lines.push(line);
      line = `${' '.repeat(indent)}${word}`;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}

const exits = (): string => {
  const codes = Object.keys(EXIT_CODES) as ErrorCode[];
  const numbers = [...new Set(Object.values(EXIT_CODES))].sort((a, b) => a - b);
  const listed = numbers.map(
    (exit) => `${exit} ${exit === 1 ? 'failed' : codes.filter((code) => EXIT_CODES[code] === exit).join(', ')}`,
  );
  return `${accent('Exit codes')}  0 done, ${listed.join(', ')}`;
};

/** The help as text: every command with its flags in a line, or one command with each flag described. */
export function helpText(version: string, command?: string): string {
  const one = command === undefined ? undefined : find(command);
  if (one) {
    return [
      `${accent(`crumza ${usageOf(one)}`)}: ${one.summary}`,
      ...one.arguments.map((arg) => `\n${row(arg.name, arg.about, 26)}`),
      ...(one.flags.length > 0 ? ['', accent('Options'), ...one.flags.map(flagRow)] : []),
      '',
      accent('Options for every command'),
      ...GLOBAL_FLAGS.map(flagRow),
      '',
      exits(),
    ].join('\n');
  }
  const width = Math.max(...COMMANDS.map((each) => usageOf(each).length)) + 4;
  return [
    `${accent('crumza')} ${version}: add Crumza components to your project as source you own.`,
    '',
    accent('Commands'),
    ...COMMANDS.map((each) => row(usageOf(each), each.summary, width)),
    '',
    accent('Options'),
    ...GLOBAL_FLAGS.map(flagRow),
    '',
    ...COMMANDS.filter((each) => each.flags.length > 0).flatMap((each) =>
      wrapped(accent(each.name.padEnd(7)), each.flags.map(written), 8),
    ),
    dim('Each command says more with "crumza <command> --help"; "crumza --help --json" gives all of it as JSON.'),
    '',
    `Items: ${ITEMS}`,
    '',
    exits(),
  ].join('\n');
}
