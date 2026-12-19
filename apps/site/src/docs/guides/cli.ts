import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

const COMMANDS: readonly (readonly [string, string])[] = [
  ['init', 'Sets up crumza.json, the core and your brand in theme.css; with --tailwind, tailwind.css too.'],
  [
    'add <items...>',
    'Adds items with what they need. --all adds every component and library; --icons adds every icon.',
  ],
  ['remove <items...>', 'Takes items out again; refused while another item needs one, unless --force.'],
  [
    'list',
    'What you can add, and what is added. --kind component, icons, lib or guide narrows it; --registry @name lists another registry.',
  ],
  [
    'view <items...>',
    'How to use an item: every example, its props, HTML attributes, keys and common mistakes. Then its files and what it needs. Guides too: view guide-theming.',
  ],
  ['diff [items...]', "Your changes against the registry's copy."],
  ['info', 'The project as Crumza sees it: config, what it found, what is added.'],
  ['mcp', 'A server that lets coding agents search, view and add, over MCP.'],
  ['build [registry.json]', 'Builds a registry of your own that others can add from. --out sets the folder.'],
];

const INIT_OPTIONS: readonly (readonly [string, string])[] = [
  ['--brand <#hex|plain>', 'Your brand colour, or plain for black and white. Without it, the default sage green.'],
  ['--framework react|html', 'Read from package.json: React when it lists react.'],
  [
    '--dir <path>',
    'Where Crumza goes, a folder of its own inside the project: src/crumza, or crumza when there is no src folder.',
  ],
  ['--typescript, --javascript', 'Read from tsconfig.json or package.json.'],
  [
    '--tailwind',
    'Also give your brand to Tailwind 4, in tailwind.css. Tailwind is optional; without it, Crumza is plain CSS.',
  ],
  [
    '--no-agents',
    'Leave AGENTS.md alone. Without it, init writes a short Crumza section there, and in CLAUDE.md when you have one.',
  ],
  ['--force', 'Start over where crumza.json already is; rewrites theme.css too.'],
];

const COMMON: readonly (readonly [string, string])[] = [
  ['-y, --yes', 'Take the defaults and ask nothing.'],
  ['--dry-run', 'Show what would change, and change nothing.'],
  ['--json', 'One JSON document on stdout, for scripts and agents, from every command; errors too.'],
  ['--overwrite', 'With add: replace files you changed, which are otherwise kept.'],
  ['--all-frameworks', 'With view, in a project: keep the examples for the other framework too.'],
  ['--cwd <dir>', 'Run in another folder.'],
];

const EXITS: readonly (readonly [string, string])[] = [
  ['0', 'Done.'],
  ['1', 'Anything else that failed.'],
  ['2', 'A wrong command, flag or value: code usage.'],
  ['3', 'No such item: code not-found.'],
  ['4', 'A registry could not be reached: code network.'],
  ['5', 'Files you changed were kept: code kept.'],
];

const rows = (items: readonly (readonly [string, string])[]): string =>
  `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <tbody>
    ${items.map(([name, what]) => `<tr><td class="docs-prop">${names(name)}</td><td>${what}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;

const CONFIG = `{
  "$schema": "https://unpkg.com/crumza/schema/config.json",
  "framework": "react",
  "typescript": true,
  "dir": "src/crumza"
}`;

// The server as Claude Code's .mcp.json and Cursor's .cursor/mcp.json write it; VS Code's .vscode/mcp.json names the
// list "servers".
const MCP_SERVER = `"crumza": {
      "type": "stdio",
      "command": "npx",
      "args": ["crumza", "mcp"]
    }`;
const MCP_JSON = `{
  "mcpServers": {
    ${MCP_SERVER}
  }
}`;
const VSCODE_JSON = `{
  "servers": {
    ${MCP_SERVER}
  }
}`;

const REGISTRIES = `{
  "registries": {
    "@acme": "https://ui.acme.dev/r/{name}.json",
    "@private": {
      "url": "https://ui.example.com/r/{name}.json",
      "headers": { "Authorization": "Bearer \${EXAMPLE_TOKEN}" }
    }
  }
}`;

export const cli: Guide = {
  slug: 'cli',
  title: 'CLI',
  summary:
    'The crumza command sets a project up, copies components in with what they need, and shows what you changed. It has no runtime dependencies.',
  sections: [
    {
      title: 'Commands',
      body: `${code('npx crumza <command> [options]', 'sh')}
${rows(COMMANDS)}`,
    },
    {
      title: 'init',
      body: `<p><code>init</code> reads what it can from your project and asks only what it cannot. It warns when your stylesheet has rules that would override Crumza's colours or fonts, such as a starter template's <code>body</code> colour.</p>
${rows(INIT_OPTIONS)}
${code('npx crumza init --brand plain --yes', 'sh')}`,
    },
    {
      title: 'add',
      body: `<p>Name the items, or add every component and library with <code>--all</code>; icons come with <code>--icons</code>. Each item brings the items it needs. A file you changed is never replaced without asking; <code>--overwrite</code> replaces it.</p>
${code('npx crumza add dialog\nnpx crumza add --all', 'sh')}
<p>An item can be a name, a guide (<code>guide-theming</code>), a name from another registry (<code>@acme/chart</code>), a URL or a <code>.json</code> file. Names take any case, and the docs' page names work too: <code>text-field</code> is <code>field</code>, <code>theming</code> is <code>guide-theming</code>. A name that is not there gets the closest ones. <code>add</code> of a guide writes nothing and points to <code>view</code>.</p>`,
    },
    {
      title: 'Options for every command',
      body: rows(COMMON),
    },
    {
      title: 'Exit codes',
      body: `<p>With <code>--json</code>, an error prints <code>{ "ok": false, "code", "message", "hint" }</code>, and the exit code says what happened:</p>
${rows(EXITS)}`,
    },
    {
      title: 'crumza.json',
      body: `<p><code>init</code> writes it; the other commands read it.</p>
${code(CONFIG, 'json', 'crumza.json')}`,
    },
    {
      title: 'Other registries',
      body: `<p>A registry is a folder of JSON files, built with <code>crumza build</code>. Add one under a namespace in <code>crumza.json</code>. Registries are reached over <code>https</code>; plain <code>http</code> works only for <code>localhost</code>. <code>\${VAR}</code> fills header and query values only, never the URL, from <code>.env</code> or <code>.env.local</code> in the project, or from shell variables that start with <code>CRUMZA_</code>, so keys stay out of the file.</p>
${code(REGISTRIES, 'json', 'crumza.json')}
${code('npx crumza add @acme/chart', 'sh')}`,
    },
    {
      title: 'For agents and scripts',
      body: `<p>Every command answers in JSON with <code>--json</code>, with one array when <code>view</code> is given several items, and <code>--dry-run</code> shows a change before it is made. A coding agent can see what is installed, add what it needs, and check its work with <code>diff</code>.</p>
<p><code>view</code> starts with the item's docs, in Markdown: the command that adds it, every example in HTML and React, each React prop beside its HTML attribute, the events and functions for plain HTML, the keys and the common mistakes. In a project it shows the code for your framework only; <code>--all-frameworks</code> keeps both. <code>view --json</code> carries them as <code>docs</code>.</p>
<p>The libraries and the core have docs too: <code>view motion</code> lists every export with its signature, and <code>view core</code> every token. Each guide is an item named <code>guide-</code> and its page: <code>view guide-theming</code>, or <code>view theming</code> for short. A component's page name works as well: <code>view text-field</code> shows <code>field</code>.</p>
${code('npx crumza view dialog\nnpx crumza view guide-react\nnpx crumza info --json\nnpx crumza add tabs --dry-run', 'sh')}
<p><code>init</code> also writes a short Crumza section into <code>AGENTS.md</code>, and into <code>CLAUDE.md</code> when you have one: where your components live, the import path that resolves in your project, how to add and read them, and where colours come from. A Next.js project also gets the App Router setup. It sits between <code>&lt;!-- crumza:start --&gt;</code> and <code>&lt;!-- crumza:end --&gt;</code>, and a later <code>init</code> rewrites only what is between them. <code>--no-agents</code> leaves both files alone.</p>
${note('<p>The site publishes <a href="/llms.txt">llms.txt</a>, a short guide to Crumza for agents that read one, and <a href="/llms-full.txt">llms-full.txt</a>, with the docs in one file.</p>')}`,
    },
    {
      title: 'MCP server',
      body: `<p><code>npx crumza mcp</code> runs a Model Context Protocol server on stdio, so a coding agent can use Crumza without a shell. It has four tools: <code>search</code> finds components, icons, libraries and guides by what they do, <code>view</code> returns what <code>crumza view</code> prints, <code>add</code> adds items as <code>crumza add --yes</code> does, keeping the files you changed, and <code>info</code> describes the project as <code>crumza info --json</code> does. <code>view</code> and <code>add</code> take names and <code>@namespace/name</code> only, never a URL or a path. It works in the folder it starts in, or in the one <code>--cwd</code> names.</p>
<p>In Claude Code:</p>
${code('claude mcp add crumza -- npx crumza mcp', 'sh')}
<p>To share it with the team, add <code>--scope project</code>: Claude Code then keeps it in the project's <code>.mcp.json</code>, which you can also write by hand. Cursor reads the same from <code>.cursor/mcp.json</code>:</p>
${code(MCP_JSON, 'json', '.mcp.json')}
<p>VS Code reads <code>.vscode/mcp.json</code>, where the list is named <code>servers</code>:</p>
${code(VSCODE_JSON, 'json', '.vscode/mcp.json')}`,
    },
  ],
};
