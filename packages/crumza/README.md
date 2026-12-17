# Crumza

A motion design system for websites, desktop apps and mobile apps built with web technologies.
Spring animations follow your gestures and keep their momentum when you change direction.
Use plain HTML and CSS or React. One brand colour sets the palette for light and dark mode.

Crumza is not a package you import from. The `crumza` command copies each component into your project as plain source:
its stylesheet, and its React component or, for plain HTML, its behaviour. From then on the code is yours to read and
change, by hand or with an AI agent. Nothing it copies needs a runtime library besides React.

> This is an alpha. Names and markup can still change between versions.

## Start

```sh
npm i crumza
```

```sh
npx crumza init
npx crumza add button tabs dialog
```

Installing it keeps everyone on the team on the same version; `npx crumza` also runs it straight from npm.

`init` asks nothing it can find out for itself. It reads `package.json` for React and TypeScript, writes `crumza.json`,
copies the core into `src/crumza` (or `crumza` when there is no `src`), and imports `crumza.css` into your app's
stylesheet when it finds one. `add` brings what each item needs along with it.

### React

```tsx
import { Button } from './crumza/components/button';
import { Tab, Tabs, TabsList, TabsPanel } from './crumza/components/tabs';

export function Settings() {
  return (
    <Tabs defaultValue="profile">
      <TabsList aria-label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="billing">Billing</Tab>
      </TabsList>
      <TabsPanel value="profile">
        <Button variant="solid">Save changes</Button>
      </TabsPanel>
      <TabsPanel value="billing">Your plan and invoices.</TabsPanel>
    </Tabs>
  );
}
```

Components keep their state in React and can be controlled (`value` and `onValueChange`, `open` and `onOpenChange`),
render their own ARIA, and pass every other prop and `ref` on to their element.

### Plain HTML

```sh
npx crumza init --framework html
npx crumza add button tabs
```

```html
<link rel="stylesheet" href="crumza/crumza.css">

<button class="cz-button" data-variant="solid" type="button">Save changes</button>

<script type="module">
  import { enhance } from './crumza/enhance.js';
  enhance();
</script>
```

The markup works on its own. `enhance()` adds the motion and the keyboard handling to everything inside the page, and
returns one function that undoes it all. It keeps wiring as the page changes: parts added later are wired as they land
and undone when they leave. `enhance(document, { watch: false })` wires only what is there. The CLI rewrites `enhance`
whenever you add or remove a component.

## What lands in your project

```
crumza.json          framework, TypeScript or JavaScript, the folder, and any other registries
src/crumza/
  crumza.css         imports everything below; the CLI keeps it in step, so leave it to the CLI
  theme.css          your brand; written once by init, then yours
  core/              tokens, the live brand, colour roles, base styles, the shared motion parts
  lib/               motion, DOM helpers, theme switching, React helpers
  components/        one stylesheet per component, and its React component or HTML behaviour
```

Without TypeScript (`--javascript`), every file comes as JavaScript.

## Commands

| Command                 | What it does                                                      |
| ----------------------- | ----------------------------------------------------------------- |
| `init`                  | Set up `crumza.json`, the core and your brand                     |
| `add <items...>`        | Add components, with what they need. `--all` adds every component |
| `remove <items...>`     | Take items out again; refused while another item needs one        |
| `list`                  | What you can add, and what is added                               |
| `view <item>`           | How to use an item, then what it holds                            |
| `diff [items...]`       | Your changes against the registry's copy                          |
| `info`                  | The project as Crumza sees it                                     |
| `mcp`                   | A server that lets coding agents search, view and add             |
| `build [registry.json]` | Build a registry of your own that others can add from             |

`--json` gives `list`, `view` and `info` output for scripts and agents. `--dry-run` shows what would change. A file you
changed is never replaced without asking; `--overwrite` replaces it.

## For coding agents

`view` starts with the item's docs, in Markdown: each React prop beside its HTML attribute, the events and functions
for plain HTML, the keys, and an example in HTML and React. `view --json` carries them as `docs`.

`init` also writes a short Crumza section into `AGENTS.md`, and into `CLAUDE.md` when you have one: where your
components live, how to add and read them, and where colours come from. It sits between `<!-- crumza:start -->` and
`<!-- crumza:end -->`, and a later `init` rewrites only what is between them. `--no-agents` leaves both files alone.

`npx crumza mcp` runs a Model Context Protocol server on stdio, with three tools: `search` finds components and icons,
`view` returns what `crumza view` prints, and `add` adds items as `crumza add --yes` does, keeping the files you
changed. It works in the folder it starts in, or in the one `--cwd` names. In Claude Code:

```sh
claude mcp add crumza -- npx crumza mcp
```

Add `--scope project` to share it with the team in `.mcp.json`. Cursor reads the same from `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "crumza": {
      "type": "stdio",
      "command": "npx",
      "args": ["crumza", "mcp"]
    }
  }
}
```

VS Code reads `.vscode/mcp.json`, where the list is named `servers`:

```json
{
  "servers": {
    "crumza": {
      "type": "stdio",
      "command": "npx",
      "args": ["crumza", "mcp"]
    }
  }
}
```

crumza.com publishes [llms.txt](https://crumza.com/llms.txt), a short guide for agents, and
[llms-full.txt](https://crumza.com/llms-full.txt), with every component's docs in one file.

## Your brand is a few variables

Set them in `theme.css`, on `:root` for the whole page, or on any element to brand just that part of it.

For plain black and white, black fills on a white page and white fills on a near-black page in dark mode, with a
clear red for danger, start with `npx crumza init --brand plain`.

| Variable                                             | What it sets                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------- |
| `--cz-brand-primary`                                 | The brand colour. The greys take its hue.                         |
| `--cz-brand-secondary`, `--cz-brand-accent`          | More brand colours; without them, the greys and the primary.      |
| `--cz-brand-danger`, `-warning`, `-success`, `-info` | Status colours.                                                   |
| `--cz-brand-paper`, `--cz-brand-ink`                 | The brand's own page and text colours.                            |
| `--cz-brand-<any>-dark`                              | Any of the above for dark mode; without it, a light tone of each. |

The browser computes every scale from these, live: change a variable and the page follows. Every scale has twelve
steps per mode, with promises: text reads at 4.5:1 on every soft background, strong text at 7:1, outlines at 3:1, and
labels at 4.5:1 on their fill. `npx crumza add brand` brings the same recipe as a script, for checking a guideline or
for anything that is not a web page.

## Tailwind

Tailwind is optional. Crumza is plain CSS in cascade layers and needs nothing else.

- In a project that already uses Tailwind 4, `init` puts one line first in your stylesheet,
  `@layer theme, base, crumza, components, utilities;`, so Tailwind's reset sits under Crumza and your utilities win
  over every component.
- `npx crumza init --tailwind` also writes `tailwind.css`, which gives your brand to Tailwind: `bg-primary` and
  `text-on-primary` for a filled part,
  `bg-page`, `bg-fill-1` to `bg-fill-4` and `text-ink` to `text-ink-3` for surfaces and text, any scale by step
  (`bg-primary-3`, `text-danger-11`), `rounded-xs` to `rounded-xl`, `font-sans` and `font-mono`. Each utility reads the
  live variable, so dark mode and a brand set on one element carry through.

Without the bridge, Crumza runs on its own CSS and nothing else changes: every component is a plain stylesheet in the
`crumza` layer.

## Other registries

A registry is a folder of JSON files, built with `crumza build`. Add one under a namespace in `crumza.json`:

```json
{
  "registries": {
    "@acme": "https://ui.acme.dev/r/{name}.json",
    "@private": {
      "url": "https://ui.example.com/r/{name}.json",
      "headers": { "Authorization": "Bearer ${EXAMPLE_TOKEN}" }
    }
  }
}
```

Then `npx crumza add @acme/chart`. `${VAR}` is read from the environment or from `.env.local`. Items can also be added
straight from a URL or a local `.json` file. An item's `docs`, in Markdown, is what `crumza view` prints first.

## The rules every component keeps

- No borders, no shadows, no focus rings. Focus shows the way hover does.
- Desktop type uses 13 and 11 px, comfortable type uses 14 and 12 px, and leading numbers can use 20 px. All text,
  labels included, uses weight 400.
- Control heights of 24, 28 and 32 px on desktop, 28, 32 and 40 px when comfortable. Every labelled control's sides are
  exactly twice the space above and below its label.
- Corners are rounded, squircle or sharp: `data-cz-corners` on any element.
- Light and dark: `data-mode` on any element, or the system setting.
- Reduced motion keeps fades and drops all travel. Forced colours (Windows High Contrast) draws edges and focus rings.
  Right-to-left pages mirror.

## Browser support

Chrome and Edge 123, Safari 18 and Firefox 128 or later. Newer features are used where they exist and replaced where
they do not: squircle corners fall back to round ones, anchor positioning and invoker commands fall back to script,
and the native select's customisable list falls back to the system list.

## Licence

MIT
