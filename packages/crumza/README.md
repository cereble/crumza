# Crumza

A motion design system for websites, desktop apps and mobile apps built with web technologies.
Spring animations follow your gestures and keep their momentum when you change direction.
Use plain HTML and CSS or React. One brand colour sets the palette for light and dark mode.

Crumza is not a package you import from. The `crumza` command copies each component into your project as plain source:
its stylesheet, and its React component or, for plain HTML, its behaviour. From then on the code is yours to read and
change, by hand or with an AI agent. Nothing it copies needs a runtime library besides React.

> This is a beta. Names and markup can still change before 1.0.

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

`--dir` names another folder. It must be a folder of its own inside the project: `.`, a folder above the project and a
link on the way are refused before anything is written. Run `init` again with the same flags and it says the project is
already set up; with different ones it stops, and `--force` starts over. `init` says the real folder it sets up, in its
question and as `root` in `--json`. It never sets up your home folder unless the home folder is a project itself (it
holds `.git`, `package.json` or `crumza.json`, as in a CI image), nor any folder inside a hidden folder of your home,
such as `~/.claude` or `~/.config/fish`.

Every command walks the way to its folder as you reached it (`--cwd` as typed, or the shell's `$PWD`) and refuses a link
that sits inside a project and leads out of it, such as a cloned repo's `packages/ui` leading to `~/.claude`, before it
reads or writes anything. A link that stays inside its project, as a monorepo's `packages/ui -> ../shared/ui` does, is
fine. `init`, `add`, `remove` and `build` also refuse a link that leads into another project, wherever the link sits,
such as a downloaded folder linked to `../code/app`: run Crumza from that folder itself. A link with nothing like a
project around it, such as `/tmp` on macOS, is yours and is followed. `init` does not set up a project through a link
below your home folder, other than your home folder's own links such as `~/dev`: run it from the real folder, as its
hint says. The folders above your home folder never count as a project, and your home folder counts only when it holds
`.git` or `crumza.json`, so `~/dev` linked to another disk works even if your home holds a stray `package.json`.

When your app's stylesheet sets the page's `color`, `background` or `font-family` on `html`, `body` or `:root` outside
any layer, as the Next.js and Vite templates do, `init` names those rules: they win over Crumza's page colours and
font. It leaves them in place for you to remove.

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

With a bundler, import it from your entry script by a relative path: `init` prints the line for the entry it finds,
such as `import { enhance } from './crumza/enhance';` in `src/main.ts`.

The markup works on its own. `enhance()` adds the motion and the keyboard handling to everything inside the page, and
returns one function that undoes it all. It keeps wiring as the page changes: parts added later are wired as they land
and undone when they leave. `enhance(document, { watch: false })` wires only what is there. The CLI rewrites `enhance`
whenever you add or remove a component.

## What lands in your project

```
crumza.json          framework, TypeScript or JavaScript, the folder, and any other registries
src/crumza/
  crumza.css         imports everything below; the CLI keeps it in step, so leave it to the CLI
  crumza.lock.json   what the CLI wrote here, so an update can tell its files from the ones you changed; commit it
  theme.css          your brand; written once by init, then yours
  core/              tokens, the live brand, colour roles, base styles, the shared motion parts
  lib/               motion, DOM helpers, theme switching, React helpers
  components/        one stylesheet per component, and its React component or HTML behaviour
```

Without TypeScript (`--javascript`), every file comes as JavaScript.

## Commands

| Command                 | What it does                                                                     |
| ----------------------- | -------------------------------------------------------------------------------- |
| `init`                  | Set up `crumza.json`, the core and your brand                                    |
| `add <items...>`        | Add items, with what they need. `--all` adds every component and library         |
| `update`                | Bring everything Crumza wrote up to date; files you changed are kept             |
| `remove <items...>`     | Take items out again; refused while another item needs one                       |
| `search <words...>`     | Find items by what they do: `dropdown`, `loading`, `arrow icon`                  |
| `list`                  | What you can add, and what is added. `--kind component`, `icons`, `lib`, `guide` |
| `view <items...>`       | How to use an item, then what it holds; or read a guide                          |
| `diff [items...]`       | Your changes against the registry's copy                                         |
| `info`                  | The project as Crumza sees it                                                    |
| `mcp`                   | A server that lets coding agents search, view and add                            |
| `build [registry.json]` | Build a registry of your own that others can add from                            |

`--all` leaves the icons out; `--icons` adds every icon, and both together add everything. `list` sums the icons up in
one line; `list --kind icons` lists them. `--dry-run` shows what would change. A file you changed is never replaced
without asking; `--overwrite` replaces it.

### Updating

After a new release, bring your project up to date:

```sh
npx crumza@latest update
```

Every file you have not changed takes its new text, all together, since the parts share code. A file you changed is
kept, and named when Crumza changed it too: `npx crumza diff <item>` shows both. `--dry-run` lists what would change.
Adding one part from a newer Crumza updates the rest in the same way. The CLI knows its own text from
`crumza.lock.json`, so commit that file, and keep code formatters off the Crumza folder: a reformatted file counts as
one you changed.

Names take any case, and the docs' page names work too: `view text-field` shows `field`, `view theming` the theming
guide. A name that is not there gets the closest ones: `view modal` asks if you meant `dialog`.

### For scripts

Every command takes `--json` and prints one JSON document on stdout: `view` with several items prints an array, `add`
and `remove` say what they wrote, kept and removed. An error prints `{ "ok": false, "code", "message", "hint" }`.
`crumza --help --json`, or `--json` alone, prints the commands, their arguments and flags, the exit codes and the error
shape as one JSON document; `crumza <command> --help --json` does the same for one command. A flag that the command's
help does not list, two flags that say opposite things (`--tailwind --no-tailwind`), or a flag that takes a value given
twice (`--kind icons --kind lib`), is a `usage` error. The exit code says what happened:

| Exit | Code                                                                | When                                          |
| ---- | ------------------------------------------------------------------- | --------------------------------------------- |
| 0    |                                                                     | Done                                          |
| 1    | `error`, `invalid-config`, `no-project`, `exists`, `needed`, `link` | Anything else                                 |
| 2    | `usage`                                                             | A wrong command, flag or value                |
| 3    | `not-found`                                                         | No such item, registry or file                |
| 4    | `network`                                                           | A registry was out of reach, or sent too much |
| 5    | `kept`                                                              | Files you changed were kept                   |

A `crumza.json` that cannot be read is reported as invalid by every command; only a missing one means there is no
project yet. Crumza reads and writes `crumza.json`, `AGENTS.md`, `CLAUDE.md` and your stylesheet only as real files of
the project: one that is a link, or sits behind one, is refused with the code `link`, and `init --force` never writes
through it. Output piped into `head` ends quietly, and nothing a registry sends can drive your terminal: control
characters are taken out of everything it prints.

## For coding agents

`view` starts with the item's docs, in Markdown: each React prop beside its HTML attribute, the events and functions
for plain HTML, the keys, and the examples. Inside a project it shows the examples for the project's framework only;
`--all-frameworks` keeps both. `view --json` carries the docs as `docs`, with `source` (`@crumza`, another registry's
namespace, a URL's origin or `local file`) and `thirdParty`. Text from anywhere but Crumza's own registry is printed
between two markers that carry a nonce made for that call, so the text cannot end the frame early. The guides are
items too: `view guide-theming`, `guide-dark-mode`, `guide-motion`. `add` of a guide writes nothing and points to
`view`.

`init` also writes a short Crumza section into `AGENTS.md`, and into `CLAUDE.md` when you have one: where your
components live, how to import, add and read them, and where colours come from. Imports are the ones that resolve in
your project: `@/crumza/components/<name>` when your `paths` cover the folder and your bundler reads them, otherwise a
relative path from the importing file. A Next.js project also gets the App Router setup: the theme script and
`suppressHydrationWarning`, `ToastProvider` in the root layout, and which parts need a client component. Only plain
aliases and plain paths inside the project are written in; anything else from your files is left out. The section
sits between `<!-- crumza:start -->` and `<!-- crumza:end -->`, and a later `init` rewrites only what is between them.
`--no-agents` leaves both files alone.

`npx crumza mcp` runs a Model Context Protocol server on stdio, with four tools: `search` finds components, icons,
libraries and guides by what they do (each word counts, and `dropdown`, `modal` or `drawer` find what Crumza calls
them), `view` returns what `crumza view` prints, `add` adds items as `crumza add --yes` does, keeping the files you
changed, and `info` gives the project as `crumza info --json` does, with the files changed by hand. `view` and `add`
take names and `@namespace/name` only: never a URL or a path, which could bring code from anywhere. Text from a
registry other than Crumza's own is framed as that registry's, between markers with a nonce: data, not instructions.
`view` answers with the docs and the paths of an item's files, never what the files hold, and any item's docs stop at
200 KB with a line that says how to read the rest. Requests run side by side, and a cancelled one stops without an
answer. The server speaks the protocol of 2026-07-28 and the versions before it that open with `initialize`. It works
in the folder it starts in, or in the one `--cwd` names. In Claude Code:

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

A registry is a folder of JSON files, built with `crumza build`. It reads the files `registry.json` lists from its
`dir` and writes `index.json` and `items/` into `public/r`, or the folder `--out` names; both must be inside the folder
of `registry.json`, with no link on the way. It writes the JavaScript twins with the TypeScript compiler installed in
the project, so build only a project whose `node_modules` you trust.

Add a registry under a namespace in `crumza.json`. Namespaces that start with `@crumza` are Crumza's own, and
`crumza.json` cannot set them:

```json
{
  "registries": {
    "@acme": "https://ui.acme.dev/r/{name}.json",
    "@private": {
      "url": "https://ui.example.com/r/{name}.json",
      "headers": { "Authorization": "Bearer ${CRUMZA_EXAMPLE_TOKEN}" }
    }
  }
}
```

Then `npx crumza add @acme/chart`. Registries are reached over `https`; plain `http` works only on this computer
(`localhost`). `${VAR}` fills header and query values only, never the URL, and only names that start with `CRUMZA_`:
from your shell, then `.env.local`, then `.env` in the project. Any other name is never sent, so a `crumza.json` from
someone else cannot send your app's secrets to its server: a registry that asks for one is refused when you use it,
`info` lists it, and every other command still works. `CRUMZA_REGISTRY_DIR` and `CRUMZA_DEBUG` are settings of the CLI
itself and are never sent either. Every other `CRUMZA_*` variable in your shell or the project's env files can be sent
to any registry the project's `crumza.json` names, so read `registries` in a cloned repo before you `view` or `add`
from it, keep a registry's key in that project's `.env.local`, and never export registry keys in your shell profile.
The env files are read only when a value needs a variable, and only as plain files of at most 64 KB: a link or a
larger file is passed over, and the error that follows names it.

`CRUMZA_REGISTRY_DIR` points the CLI at a local registry folder, for working on a registry itself. Its items and its
catalog are not Crumza's word: `view` frames them as outside text, `list` says where they come from and quotes any title
or description that reads like a marker, `view --json`, `list --json` and MCP `search` mark them `local registry
"<folder>"` and third-party, and `info` and the MCP server say which folder is in use, always quoted on one line. A
value with a control character or a line break, or one that is not a folder, is refused before anything runs.

Items can also be added straight from a URL or a local `.json` file, at a terminal; the MCP server takes names only.
An item's `docs`, in Markdown, is what `crumza view` prints first.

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

Chrome and Edge 125, Safari 18 and Firefox 128 or later: the oldest versions the colour system works in, and the
versions the floor tests run on. Newer features are used where they exist and replaced where they do not: squircle
corners fall back to round ones, anchor positioning, invoker commands and a dialog's toggle events fall back to script,
and the native select's customisable list falls back to the system list.

## Licence

MIT. One drawing comes from another project, under its own licence: see `THIRD_PARTY_NOTICES.md` in this package. The
brand icons draw other companies' marks: those names and marks belong to their owners, the licence gives no right to
them, and Crumza is not affiliated with any of them.
