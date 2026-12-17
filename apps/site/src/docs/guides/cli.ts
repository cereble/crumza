import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

const COMMANDS: readonly (readonly [string, string])[] = [
  ['init', 'Sets up crumza.json, the core and your brand in theme.css; with --tailwind, tailwind.css too.'],
  ['add <items...>', 'Adds components with what they need. --all adds every component.'],
  ['remove <items...>', 'Takes items out again; refused while another item needs one, unless --force.'],
  ['list', 'What you can add, and what is added. --registry @name lists another registry.'],
  [
    'view <item>',
    'How to use an item: its props, HTML attributes, keys and an example. Then its files and what it needs.',
  ],
  ['diff [items...]', "Your changes against the registry's copy."],
  ['info', 'The project as Crumza sees it: config, what it found, what is added.'],
  ['mcp', 'A server that lets coding agents search, view and add, over MCP.'],
  ['build [registry.json]', 'Builds a registry of your own that others can add from. --out sets the folder.'],
];

const INIT_OPTIONS: readonly (readonly [string, string])[] = [
  ['--brand <#hex|plain>', 'Your brand colour, or plain for black and white. Without it, Mochi green.'],
  ['--framework react|html', 'Read from package.json: React when it lists react.'],
  ['--dir <path>', 'Where Crumza goes: src/crumza, or crumza when there is no src folder.'],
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
  ['--json', 'Output for scripts and agents, from list, view and info.'],
  ['--overwrite', 'With add: replace files you changed, which are otherwise kept.'],
  ['--cwd <dir>', 'Run in another folder.'],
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
      body: `<p><code>init</code> reads what it can from your project and asks only what it cannot.</p>
${rows(INIT_OPTIONS)}
${code('npx crumza init --brand plain --yes', 'sh')}`,
    },
    {
      title: 'add',
      body: `<p>Name the items, or add every component with <code>--all</code>. Each brings the items it needs. A file you changed is never replaced without asking; <code>--overwrite</code> replaces it.</p>
${code('npx crumza add dialog\nnpx crumza add --all', 'sh')}
<p>An item can be a name, a name from another registry (<code>@acme/chart</code>), a URL or a <code>.json</code> file.</p>`,
    },
    {
      title: 'Options for every command',
      body: rows(COMMON),
    },
    {
      title: 'crumza.json',
      body: `<p><code>init</code> writes it; the other commands read it.</p>
${code(CONFIG, 'json', 'crumza.json')}`,
    },
    {
      title: 'Other registries',
      body: `<p>A registry is a folder of JSON files, built with <code>crumza build</code>. Add one under a namespace in <code>crumza.json</code>. <code>\${VAR}</code> reads the environment or <code>.env.local</code>, so keys stay out of the file.</p>
${code(REGISTRIES, 'json', 'crumza.json')}
${code('npx crumza add @acme/chart', 'sh')}`,
    },
    {
      title: 'For agents and scripts',
      body: `<p><code>list</code>, <code>view</code> and <code>info</code> answer in JSON with <code>--json</code>, and <code>--dry-run</code> shows a change before it is made. A coding agent can see what is installed, add what it needs, and check its work with <code>diff</code>.</p>
<p><code>view</code> starts with the item's docs, in Markdown: each React prop beside its HTML attribute, the events and functions for plain HTML, the keys, and an example in HTML and React. <code>view --json</code> carries them as <code>docs</code>.</p>
${code('npx crumza view dialog\nnpx crumza info --json\nnpx crumza add tabs --dry-run', 'sh')}
<p><code>init</code> also writes a short Crumza section into <code>AGENTS.md</code>, and into <code>CLAUDE.md</code> when you have one: where your components live, how to add and read them, and where colours come from. It sits between <code>&lt;!-- crumza:start --&gt;</code> and <code>&lt;!-- crumza:end --&gt;</code>, and a later <code>init</code> rewrites only what is between them. <code>--no-agents</code> leaves both files alone.</p>
${note('<p>The site publishes <a href="/llms.txt">llms.txt</a>, a short guide to Crumza for agents that read one, and <a href="/llms-full.txt">llms-full.txt</a>, with every component\'s docs in one file.</p>')}`,
    },
    {
      title: 'MCP server',
      body: `<p><code>npx crumza mcp</code> runs a Model Context Protocol server on stdio, so a coding agent can use Crumza without a shell. It has three tools: <code>search</code> finds components and icons, <code>view</code> returns what <code>crumza view</code> prints, and <code>add</code> adds items as <code>crumza add --yes</code> does, keeping the files you changed. It works in the folder it starts in, or in the one <code>--cwd</code> names.</p>
<p>In Claude Code:</p>
${code('claude mcp add crumza -- npx crumza mcp', 'sh')}
<p>To share it with the team, add <code>--scope project</code>: Claude Code then keeps it in the project's <code>.mcp.json</code>, which you can also write by hand. Cursor reads the same from <code>.cursor/mcp.json</code>:</p>
${code(MCP_JSON, 'json', '.mcp.json')}
<p>VS Code reads <code>.vscode/mcp.json</code>, where the list is named <code>servers</code>:</p>
${code(VSCODE_JSON, 'json', '.vscode/mcp.json')}`,
    },
  ],
};
