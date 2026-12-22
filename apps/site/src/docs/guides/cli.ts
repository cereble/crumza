import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

/** Every command with what it does, `add <items...>` as the help writes it. */
export const COMMANDS: readonly (readonly [string, string])[] = [
  ['init', 'Sets up crumza.json, the core and your brand in theme.css; with --tailwind, tailwind.css too.'],
  [
    'add <items...>',
    'Adds items with what they need. --all adds every component and library; --icons adds every icon.',
  ],
  ['update', 'Brings everything Crumza wrote here up to date. Files you changed are kept.'],
  ['remove <items...>', 'Takes items out again; refused while another item needs one, unless --force.'],
  ['search <words...>', 'Finds items by what they do, such as dropdown or loading. --kind narrows it.'],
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
  [
    'build [registry.json]',
    'Builds a registry of your own that others can add from. --out sets the folder, inside the project.',
  ],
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
  [
    '--json',
    'One JSON document on stdout, for scripts and agents, from every command; errors too. With --help, or alone, the help itself: every command, its flags, the exit codes and the error shape.',
  ],
  ['--overwrite', 'With add or update: replace files you changed, which are otherwise kept.'],
  ['--all-frameworks', 'With view, in a project: keep the examples for the other framework too.'],
  ['--cwd <dir>', 'Run in another folder.'],
];

const EXITS: readonly (readonly [string, string])[] = [
  ['0', 'Done.'],
  ['1', 'Anything else that failed.'],
  ['2', 'A wrong command, flag or value: code usage.'],
  ['3', 'No such item, registry or file: code not-found.'],
  ['4', 'A registry was out of reach, or sent too much: code network.'],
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
      "headers": { "Authorization": "Bearer \${CRUMZA_EXAMPLE_TOKEN}" }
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
      body: `<p><code>init</code> reads what it can from your project and asks only what it cannot. It warns when your stylesheet has rules that would override Crumza's colours or fonts, such as a starter template's <code>body</code> colour. It says the real folder it sets up, in its question and as <code>root</code> in <code>--json</code>. It never sets up your home folder unless the home folder is a project itself (it holds <code>.git</code>, <code>package.json</code> or <code>crumza.json</code>, as in a CI image), nor any folder inside a hidden folder of your home, such as <code>~/.claude</code> or <code>~/.config/fish</code>.</p>
<p>Every command walks the way to its folder as you reached it, <code>--cwd</code> as typed or the shell's <code>$PWD</code>, and refuses a link that sits inside a project and leads out of it, such as a cloned repo's <code>packages/ui</code> leading to <code>~/.claude</code>, before it reads or writes anything. A link that stays inside its project, as a monorepo's <code>packages/ui -&gt; ../shared/ui</code> does, is fine. <code>init</code>, <code>add</code>, <code>remove</code> and <code>build</code> also refuse a link that leads into another project, wherever the link sits, such as a downloaded folder linked to <code>../code/app</code>: run Crumza from that folder itself. A link with nothing like a project around it, such as <code>/tmp</code> on macOS, is yours and is followed. <code>init</code> does not set up a project through a link below your home folder, other than your home folder's own links such as <code>~/dev</code>: run it from the real folder, as its hint says. The folders above your home folder never count as a project, and your home folder counts only when it holds <code>.git</code> or <code>crumza.json</code>, so <code>~/dev</code> linked to another disk works even if your home holds a stray <code>package.json</code>.</p>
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
      title: 'update',
      body: `<p>After a new release, bring your project up to date:</p>
${code('npx crumza@latest update --dry-run\nnpx crumza@latest update', 'sh')}
<p>Every file you have not changed takes its new text, all together, since the parts share code. A file you changed is kept, and named when Crumza changed it too: <code>npx crumza diff</code> shows both. Adding one part from a newer Crumza updates the rest in the same way.</p>
<p>The CLI knows its own text from <code>crumza.lock.json</code>, which it keeps in your Crumza folder. Commit that file, and keep code formatters off the folder: a reformatted file counts as one you changed.</p>`,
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
      body: `<p>A registry is a folder of JSON files, built with <code>crumza build</code>. Add one under a namespace in <code>crumza.json</code>. Registries are reached over <code>https</code>; plain <code>http</code> works only for <code>localhost</code>. <code>\${VAR}</code> fills header and query values only, never the URL, and only names that start with <code>CRUMZA_</code>: from your shell, then <code>.env.local</code>, then <code>.env</code> in the project. Any other name, and the CLI's own <code>CRUMZA_REGISTRY_DIR</code> and <code>CRUMZA_DEBUG</code>, is never sent, so a <code>crumza.json</code> from someone else cannot send your app's secrets: a registry that asks for one is refused when you use it, <code>info</code> lists it, and every other command still works.</p>
${code(REGISTRIES, 'json', 'crumza.json')}
${code('npx crumza add @acme/chart', 'sh')}
<p>Every other <code>CRUMZA_*</code> variable in your shell or the project's env files can be sent to any registry the project's <code>crumza.json</code> names. Read <code>registries</code> in a cloned repo before you <code>view</code> or <code>add</code> from it, keep a registry's key in that project's <code>.env.local</code>, and never export registry keys in your shell profile. The env files are read only when a value needs a variable, and only as plain files of at most 64 KB; a link or a larger file is passed over, and the error that follows names it.</p>
<p><code>CRUMZA_REGISTRY_DIR</code> points the CLI at a local registry folder, for working on a registry itself. Its items and its catalog are not Crumza's word: <code>view</code> frames them as outside text, <code>list</code> says where they come from and quotes any title or description that reads like a marker, <code>view --json</code>, <code>list --json</code> and MCP <code>search</code> mark them <code>local registry "&lt;folder&gt;"</code> and third-party, and <code>info</code> and the MCP server say which folder is in use, always quoted on one line. A value with a control character or a line break, or one that is not a folder, is refused before anything runs. Namespaces that start with <code>@crumza</code> are Crumza's own, and <code>crumza.json</code> cannot set them.</p>`,
    },
    {
      title: 'build',
      body: `<p><code>build</code> reads the files <code>registry.json</code> lists from its <code>dir</code> and writes <code>index.json</code> and <code>items/</code> into <code>public/r</code>, or the folder <code>--out</code> names. Both must be inside the folder of <code>registry.json</code>, with no link on the way: an <code>--out</code> outside it is refused. It writes the JavaScript twins with the TypeScript compiler installed in the project, so build only a project whose <code>node_modules</code> you trust.</p>
${code('npx crumza build\nnpx crumza build registry.json --out public/r', 'sh')}`,
    },
    {
      title: 'For agents and scripts',
      body: `<p>Every command answers in JSON with <code>--json</code>, with one array when <code>view</code> is given several items, and <code>--dry-run</code> shows a change before it is made. A coding agent can see what is installed, add what it needs, and check its work with <code>diff</code>.</p>
<p><code>view</code> starts with the item's docs, in Markdown: the command that adds it, every example in HTML and React, each React prop beside its HTML attribute, the events and functions for plain HTML, the keys and the common mistakes. In a project it shows the code for your framework only; <code>--all-frameworks</code> keeps both. <code>view --json</code> carries them as <code>docs</code>, with <code>source</code> (<code>@crumza</code>, another registry's namespace, a URL's origin or <code>local file</code>) and <code>thirdParty</code>. Text from anywhere but Crumza's own registry is printed between two markers that carry a nonce made for that call, so the text cannot end the frame early.</p>
<p><code>crumza --help --json</code> prints the commands, their arguments and flags, the exit codes and the error shape as one JSON document; <code>crumza &lt;command&gt; --help --json</code> does the same for one command. A flag that the command's help does not list, two flags that say opposite things, or a flag that takes a value given twice, is a <code>usage</code> error.</p>
<p>The libraries and the core have docs too: <code>view motion</code> lists every export with its signature, and <code>view core</code> every token. Each guide is an item named <code>guide-</code> and its page: <code>view guide-theming</code>, or <code>view theming</code> for short. A component's page name works as well: <code>view text-field</code> shows <code>field</code>.</p>
${code('npx crumza view dialog\nnpx crumza view guide-react\nnpx crumza info --json\nnpx crumza add tabs --dry-run', 'sh')}
<p><code>init</code> also writes a short Crumza section into <code>AGENTS.md</code>, and into <code>CLAUDE.md</code> when you have one: where your components live, the import path that resolves in your project, how to add and read them, and where colours come from. A Next.js project also gets the App Router setup. It sits between <code>&lt;!-- crumza:start --&gt;</code> and <code>&lt;!-- crumza:end --&gt;</code>, and a later <code>init</code> rewrites only what is between them. <code>--no-agents</code> leaves both files alone.</p>
${note('<p>The site publishes <a href="/llms.txt">llms.txt</a>, a short guide to Crumza for agents that read one, and <a href="/llms-full.txt">llms-full.txt</a>, with the docs in one file.</p>')}`,
    },
    {
      title: 'MCP server',
      body: `<p><code>npx crumza mcp</code> runs a Model Context Protocol server on stdio, so a coding agent can use Crumza without a shell. It has four tools: <code>search</code> finds components, icons, libraries and guides by what they do, <code>view</code> returns what <code>crumza view</code> prints, <code>add</code> adds items as <code>crumza add --yes</code> does, keeping the files you changed, and <code>info</code> describes the project as <code>crumza info --json</code> does. <code>view</code> and <code>add</code> take names and <code>@namespace/name</code> only, never a URL or a path. <code>view</code> answers with the docs and the paths of an item's files, never what the files hold, and any item's docs stop at 200 KB with a line that says how to read the rest. It works in the folder it starts in, or in the one <code>--cwd</code> names.</p>
<p>In Claude Code:</p>
${code('claude mcp add crumza -- npx crumza mcp', 'sh')}
<p>To share it with the team, add <code>--scope project</code>: Claude Code then keeps it in the project's <code>.mcp.json</code>, which you can also write by hand. Cursor reads the same from <code>.cursor/mcp.json</code>:</p>
${code(MCP_JSON, 'json', '.mcp.json')}
<p>VS Code reads <code>.vscode/mcp.json</code>, where the list is named <code>servers</code>:</p>
${code(VSCODE_JSON, 'json', '.vscode/mcp.json')}`,
    },
  ],
};
