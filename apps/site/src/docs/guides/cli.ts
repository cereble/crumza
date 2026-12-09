import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

const COMMANDS: readonly (readonly [string, string])[] = [
  ['init', 'Sets up crumza.json, the core and your brand in theme.css; with --tailwind, tailwind.css too.'],
  ['add <items...>', 'Adds components with what they need. --all adds every component.'],
  ['remove <items...>', 'Takes items out again; refused while another item needs one, unless --force.'],
  ['list', 'What you can add, and what is added. --registry @name lists another registry.'],
  ['view <item>', 'What an item holds: its files and what it needs.'],
  ['diff [items...]', "Your changes against the registry's copy."],
  ['info', 'The project as Crumza sees it: config, what it found, what is added.'],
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
${code('npx crumza info --json\nnpx crumza add tabs --dry-run', 'sh')}
${note('<p>The site publishes <a href="/llms.txt">llms.txt</a>, a short guide to Crumza for agents that read one.</p>')}`,
    },
  ],
};
