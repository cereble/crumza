# Crumza

Crumza is a motion design system for websites, desktop apps and mobile apps, in plain HTML and CSS or React. The
`crumza` command copies each component into your project as source you own, with springs that follow the pointer and
one brand colour that sets the palette for light and dark mode.

Docs, every component live, and the icons: [crumza.com](https://crumza.com).

> Crumza is in beta. Names and markup can still change before 1.0.

## Quick start

Node 22.18 or later. In your project:

```sh
npx crumza init
npx crumza add button tabs dialog
```

`init` reads `package.json` to choose React or plain HTML and TypeScript or JavaScript, writes `crumza.json`, copies the
core into `src/crumza` (or `crumza` when there is no `src`) and imports `crumza.css` into your stylesheet when it finds
one. `add` brings what each item needs along with it.

### React

```tsx
import { Button } from './crumza/components/button';

export function Save() {
  return <Button variant="solid">Save changes</Button>;
}
```

### Plain HTML

```sh
npx crumza init --framework html
npx crumza add button
```

```html
<link rel="stylesheet" href="crumza/crumza.css">

<button class="cz-button" data-variant="solid" type="button">Save changes</button>

<script type="module">
  import { enhance } from './crumza/enhance.js';
  enhance();
</script>
```

The markup works on its own; `enhance()` adds the motion and the keyboard handling. Installation in more detail:
[crumza.com/docs/installation](https://crumza.com/docs/installation/). Every command and option:
[packages/crumza/README.md](packages/crumza/README.md).

### Staying up to date

```sh
npx crumza@latest update
```

Crumza keeps a record of what it wrote, so `update` brings every file you have not touched to the new version and keeps
the ones you changed, naming those that changed on both sides.

## For AI coding agents

- `npx crumza view <name>` prints an item's docs: what it is for, an example in your framework, its props, keys and
  accessibility notes. `--json` gives the same for scripts.
- `npx crumza search <words>` finds an item by what people call it, such as `dropdown`.
- `npx crumza mcp` is an MCP server with `search`, `view`, `add` and `info`. In Claude Code:
  `claude mcp add crumza -- npx crumza mcp`.
- `init` writes a short Crumza section into your `AGENTS.md` (and `CLAUDE.md` when you have one), between markers, so
  a later `init` rewrites only that part. `--no-agents` leaves both files alone.
- [crumza.com/llms.txt](https://crumza.com/llms.txt) indexes the docs for language models.

## Browser support

Chrome and Edge 125, Safari 18 and Firefox 128 or later: the oldest versions the colour system works in, and the
versions the floor tests run on. Newer features are used where they exist and replaced where they do not: squircle
corners fall back to round ones, and anchor positioning, invoker commands and a dialog's toggle events fall back to
script.

## This repository

| Folder                               | What it is                                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| [`packages/crumza`](packages/crumza) | The `crumza` command, published to npm. It carries the registry built from `packages/ui`.    |
| [`packages/ui`](packages/ui)         | Every component, laid out the way it lands in a project: `core/`, `lib/`, `components/`.     |
| [`apps/docs`](apps/docs)             | Every component on one plain HTML page, the bed for the browser tests.                       |
| [`apps/react`](apps/react)           | A React project that takes Crumza through the CLI, with the React components' browser tests. |
| [`apps/site`](apps/site)             | crumza.com: the home page, the gallery, the showcase and the docs, built as static pages.    |
| [`apps/floor`](apps/floor)           | The checks that run on the oldest browsers Crumza supports.                                  |

```sh
pnpm install
pnpm validate   # Biome, build, types, unit tests, then the browser tests in Chromium and WebKit
```

How to set up, the house rules and how to add a component or an icon: [CONTRIBUTING.md](CONTRIBUTING.md). Releases:
[RELEASING.md](RELEASING.md) and [CHANGELOG.md](CHANGELOG.md). Security reports: [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE). One drawing comes from another project, under its own licence:
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The brand icons draw other companies' marks: those names and marks
belong to their owners, the licence gives no right to them, and Crumza is not affiliated with any of them.
