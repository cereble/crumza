import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapter } from './chapter.ts';
import { copy, icon } from './parts.ts';

/*
 * The source chapter: a dark code surface. On one side a terminal, where you run the CLI or your coding agent calls it
 * over MCP; on the other the project, whose files spring in as the commands write them. The terminal says only what the
 * CLI says: every build runs init, then the MCP server's search, view and add, in a new React and TypeScript project,
 * and the page shows their words and the files they wrote. So it cannot drift from what `npx crumza` does.
 */

const BIN = fileURLToPath(new URL('../../../../packages/crumza/src/bin.ts', import.meta.url));

/** Every file under a folder, by its path from there. */
const walk = (root: string, base = ''): string[] =>
  readdirSync(join(root, base), { withFileTypes: true }).flatMap((entry) => {
    const path = base ? `${base}/${entry.name}` : entry.name;
    return entry.isDirectory() ? walk(root, path) : [path];
  });

/** The calls an agent makes, each with its arguments. */
const CALLS = [
  ['search', { query: 'select' }],
  ['view', { name: 'select' }],
  ['add', { names: ['select'] }],
] as const;

interface Reply {
  readonly id?: number;
  readonly result?: { readonly isError?: boolean; readonly content?: readonly { readonly text?: string }[] };
}

interface Rehearsal {
  /** The crumza folder, from crumza.json. */
  readonly dir: string;
  /** What init says, line by line. */
  readonly init: readonly string[];
  /** The command AGENTS.md gives coding agents, to add the MCP server. */
  readonly mcp: string;
  /** Each call's answer, line by line, in the order of CALLS. */
  readonly answers: readonly (readonly string[])[];
  /** The files init wrote, then the ones add wrote, by their place in the project. */
  readonly initFiles: readonly string[];
  readonly addFiles: readonly string[];
}

/**
 * Runs the CLI as a person and an agent would, in a new React and TypeScript project with a stylesheet at its root:
 * init, then the MCP server with the agent's calls. Keeps what they said and the files they wrote.
 */
function rehearse(): Rehearsal {
  const root = mkdtempSync(join(tmpdir(), 'crumza-home-'));
  try {
    const project = {
      name: 'my-app',
      private: true,
      dependencies: { react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { typescript: '^5.0.0' },
    };
    writeFileSync(join(root, 'package.json'), `${JSON.stringify(project, null, 2)}\n`);
    writeFileSync(join(root, 'tsconfig.json'), '{}\n');
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src/index.css'), '');
    const crumza = (args: readonly string[], input = ''): string[] =>
      execFileSync(process.execPath, [BIN, ...args], { cwd: root, input, encoding: 'utf8', stdio: 'pipe' })
        .trimEnd()
        .split('\n');
    const before = new Set(walk(root));
    const init = crumza(['init', '--yes']);
    const initFiles = walk(root).filter((path) => !before.has(path));
    const requests = [
      {
        jsonrpc: '2.0',
        id: 0,
        method: 'initialize',
        params: { capabilities: {}, clientInfo: { name: 'crumza-site', version: '1' } },
      },
      { jsonrpc: '2.0', method: 'notifications/initialized' },
      ...CALLS.map(([name, args], i) => ({
        jsonrpc: '2.0',
        id: i + 1,
        method: 'tools/call',
        params: { name, arguments: args },
      })),
    ];
    const replies = crumza(['mcp'], requests.map((request) => `${JSON.stringify(request)}\n`).join('')).map(
      (line) => JSON.parse(line) as Reply,
    );
    const answers = CALLS.map((_, i) => {
      const reply = replies.find((each) => each.id === i + 1);
      const text = reply?.result?.content?.[0]?.text;
      if (text === undefined || reply?.result?.isError) throw new Error(`crumza mcp: ${JSON.stringify(reply)}`);
      return text.split('\n');
    });
    const mcp = /`(claude mcp add [^`]+)`/.exec(readFileSync(join(root, 'AGENTS.md'), 'utf8'))?.[1];
    if (!mcp) throw new Error('AGENTS.md no longer gives coding agents the command that adds the MCP server.');
    const { dir } = JSON.parse(readFileSync(join(root, 'crumza.json'), 'utf8')) as { dir: string };
    const addFiles = walk(root).filter((path) => !before.has(path) && !initFiles.includes(path));
    return { dir, init, mcp, answers, initFiles, addFiles };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

const said = rehearse();
/** What the server answered a call. */
const answerTo = (tool: (typeof CALLS)[number][0]): readonly string[] =>
  said.answers[CALLS.findIndex(([name]) => name === tool)] ?? [];
/** The first lines of an answer with words in them. An answer in JSON is one line, as an agent reads it. */
const first = (lines: readonly string[], count: number): string[] => {
  try {
    return [JSON.stringify(JSON.parse(lines.join('\n')))];
  } catch {
    return lines.filter((text) => text.trim() !== '').slice(0, count);
  }
};

const escapeHtml = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const accent = (text: string): string => `<span class="source-accent">${text}</span>`;
/** A line in the terminal's colours: the CLI paints the folder, the commands it suggests and the word for success. */
const painted = (text: string): string =>
  escapeHtml(text)
    .replace(/^(Done\.|Added)(?= )/, accent)
    .replace(/, in (\S+)\.$/, (_, dir: string) => `, in ${accent(dir)}.`)
    .replace(/npx crumza (?:add [\w-]+|[\w-]+)/g, accent);

/** Which run writes a file: init, with AGENTS.md a beat later as the CLI says it, or add. */
type Written = 'init' | 'agents' | 'add';

interface Folder {
  readonly name: string;
  readonly written: Written;
  readonly folders: Map<string, Folder>;
  readonly files: { readonly name: string; readonly written: Written }[];
}

const folder = (name: string, written: Written): Folder => ({ name, written, folders: new Map(), files: [] });

/** The files the project gets, placed in the order they are written, so each folder belongs to the run that made it. */
const project = folder('', 'init');
const place = (path: string, written: Written): void => {
  const parts = path.split('/');
  const name = parts.pop() ?? path;
  let at = project;
  for (const part of parts) {
    let next = at.folders.get(part);
    if (!next) {
      next = folder(part, written);
      at.folders.set(part, next);
    }
    at = next;
  }
  at.files.push({ name, written });
};
for (const path of said.initFiles) place(path, /^(AGENTS|CLAUDE)\.md$/.test(path) ? 'agents' : 'init');
for (const path of said.addFiles) place(path, 'add');

/** Folders that show their files; the rest show how many they hold. */
const OPEN = new Set([said.dir, `${said.dir}/components`]);

const count = (at: Folder): number => at.files.length + [...at.folders.values()].reduce((sum, f) => sum + count(f), 0);
const byName = (a: { name: string }, b: { name: string }): number => a.name.localeCompare(b.name, 'en');
const iconFor = (name: string): string =>
  icon(
    name.endsWith('.json')
      ? 'i-braces'
      : name.endsWith('.md')
        ? 'i-doc'
        : name.endsWith('.css')
          ? 'i-hash-file'
          : 'i-code',
  );

/** A folder that holds one folder and nothing else shows as one row, as editors show it: src/crumza. */
const compact = (at: Folder): Folder => {
  const [only] = at.folders.values();
  return only && at.folders.size === 1 && at.files.length === 0
    ? compact({ ...only, name: `${at.name}/${only.name}` })
    : at;
};

/**
 * A folder's items in the kit's tree, folders first and then files, each by name, as editors list them; with how many
 * rows they show, a closed folder being one.
 */
function treeItems(at: Folder, path: string, depth: number): { readonly html: string; readonly rows: number } {
  const row = (label: string, glyph: string, meta = ''): string =>
    `<span class="cz-tree-row">${glyph}<span class="cz-tree-label">${label}</span>${meta}</span>`;
  const attributes = (written: Written): string =>
    `role="treeitem" tabindex="-1" aria-level="${depth + 1}" style="--cz-depth: ${depth}" data-written="${written}"`;
  const html: string[] = [];
  let rows = 0;
  for (const sub of [...at.folders.values()].map(compact).sort(byName)) {
    const full = path ? `${path}/${sub.name}` : sub.name;
    const open = OPEN.has(full);
    const inside = treeItems(sub, full, depth + 1);
    rows += 1 + (open ? inside.rows : 0);
    html.push(
      `<li class="cz-tree-item" ${attributes(sub.written)} aria-expanded="${open}">${row(
        sub.name,
        icon('i-folder'),
        open ? '' : `<span class="cz-tree-meta">${count(sub)}</span>`,
      )}<ul role="group" style="--cz-depth: ${depth}"${open ? '' : ' hidden'}>${inside.html}</ul></li>`,
    );
  }
  for (const file of [...at.files].sort(byName)) {
    rows += 1;
    html.push(`<li class="cz-tree-item" ${attributes(file.written)}>${row(file.name, iconFor(file.name))}</li>`);
  }
  return { html: html.join(''), rows };
}

const tree = treeItems(project, '', 0);

/*
 * The terminal's lines, in the order they arrive. A command is typed into the kit's copy button; an answer is typed
 * after its question; the rest arrive whole. `wait` is how long a line takes after the one before, in milliseconds,
 * and `writes` names the files that spring into the tree just before it.
 */
type Line =
  | { readonly kind: 'cmd'; readonly text: string; readonly wait: number }
  | { readonly kind: 'out' | 'result'; readonly html: string; readonly wait: number; readonly writes?: Written }
  | { readonly kind: 'ask'; readonly html: string; readonly answer: string; readonly wait: number }
  | { readonly kind: 'call'; readonly tool: string; readonly args: string; readonly wait: number }
  | { readonly kind: 'prompt'; readonly wait: number };

const PROMPT = '<span class="source-prompt" aria-hidden="true">$</span>';

function line(each: Line): string {
  const open = (extra = ''): string =>
    `<p class="source-line" data-kind="${each.kind}" data-wait="${each.wait}"${extra}>`;
  switch (each.kind) {
    case 'cmd':
      return `${open()}${PROMPT} ${copy(each.text)}</p>`;
    case 'ask':
      return `${open()}${each.html} <span data-type>${each.answer}</span></p>`;
    case 'call':
      return `${open()}<span class="source-tool">${each.tool}</span> ${escapeHtml(each.args)}</p>`;
    case 'prompt':
      return `${open()}${PROMPT}<span class="source-caret" aria-hidden="true"></span></p>`;
    default:
      return `${open(each.writes ? ` data-writes="${each.writes}"` : '')}${each.html}</p>`;
  }
}

/** The line of init's that reports a write, so its files spring in just before it. */
const lineOf = (pattern: RegExp, what: string): number => {
  const at = said.init.findIndex((text) => pattern.test(text));
  if (at < 0) throw new Error(`init no longer says ${what}; the home page's source chapter waits for it.`);
  return at;
};
const done = lineOf(/^Done\./, '"Done."');
const agents = lineOf(/^AGENTS\.md\b/, 'which files tell coding agents about Crumza');
const report = first(answerTo('add'), 1)[0] ?? '';

/**
 * You, in a terminal. There init asks before it writes, so its question shows here; the rehearsal ran with --yes, which
 * asks nothing. Add reports what it wrote and then lists the files, one a line: the tree shows them instead.
 */
const YOU: readonly Line[] = [
  { kind: 'cmd', text: 'npx crumza init', wait: 0 },
  ...said.init.flatMap((text, i): Line[] => {
    const writes: Written | undefined = i === done ? 'init' : i === agents ? 'agents' : undefined;
    const out: Line = { kind: 'out', html: painted(text), wait: i === 0 ? 380 : 140, ...(writes ? { writes } : {}) };
    if (i > 0) return [out];
    return [out, { kind: 'ask', html: 'Set it up here? <span class="source-dim">(Y/n)</span>', answer: 'y', wait: 90 }];
  }),
  { kind: 'cmd', text: 'npx crumza add select', wait: 520 },
  { kind: 'out', html: painted(report), wait: 420, writes: 'add' },
  { kind: 'prompt', wait: 380 },
];

/**
 * Your agent: one command gives it Crumza's MCP server, then it searches, reads the docs and adds. Each call shows the
 * first lines of its answer, in the server's words, without colour, since a tool's answer is plain text.
 */
const AGENT: readonly Line[] = [
  { kind: 'cmd', text: said.mcp, wait: 0 },
  ...CALLS.flatMap(([tool, args], i): Line[] => {
    const lines = first(answerTo(tool), tool === 'search' ? 3 : tool === 'view' ? 2 : 1);
    return [
      { kind: 'call', tool, args: JSON.stringify(Object.values(args)[0]), wait: i === 0 ? 700 : 520 },
      ...lines.map(
        (text, at): Line => ({
          kind: 'result',
          html: escapeHtml(text),
          wait: at === 0 ? 420 : 70,
          ...(tool === 'add' ? { writes: 'add' as const } : {}),
        }),
      ),
    ];
  }),
];

/** A script's panel. `has` names the files the project holds before it starts: the agent's project is set up already. */
const panel = (id: string, lines: readonly Line[], has: string, hidden: boolean): string =>
  `<div class="cz-tabs-panel source-panel" role="tabpanel" id="source-${id}" aria-labelledby="source-tab-${id}" data-has="${has}"${hidden ? ' hidden' : ''}>
        ${lines.map(line).join('\n        ')}
      </div>`;

const tab = (id: string, name: string, selected: boolean): string =>
  `<button type="button" class="cz-tab" role="tab" id="source-tab-${id}" aria-controls="source-${id}" aria-selected="${selected}"${selected ? '' : ' tabindex="-1"'}>${name}</button>`;

export const sourceChapter: string = chapter({
  id: 'start',
  title: 'Own every line.',
  lede: 'The CLI copies each component into your project as source you can read and change. Your coding agent reads the same docs, through MCP.',
  href: '/docs/installation/',
  link: 'Installation guide',
  stage: `<div class="chapter-stage source-stage" data-mode="dark" data-source-stage>
    <div class="source-term">
      <div class="source-bar">
        <div class="cz-tabs-list" role="tablist" aria-label="Who runs the CLI">
          ${tab('you', 'You', true)}
          ${tab('agent', 'Your agent', false)}
        </div>
        <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-source-replay>${icon('i-replay')}Replay</button>
      </div>
      <div class="source-panels">
      ${panel('you', YOU, '', false)}
      ${panel('agent', AGENT, 'init agents', true)}
      </div>
    </div>
    <div class="source-project">
      <p class="source-project-head" id="source-project">Your project</p>
      <ul class="cz-tree source-tree" role="tree" aria-labelledby="source-project" data-label-rename="Rename {name}" data-label-moved="{name}, moved to {position} of {total}" style="--source-rows: ${tree.rows}">${tree.html.replace('tabindex="-1"', 'tabindex="0"')}</ul>
    </div>
  </div>`,
});
