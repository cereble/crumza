# Crumza

A component kit that turns a brand into a complete, accessible interface. Set one colour and every colour follows,
live, in light and dark mode, each kept readable. No borders and no shadows: layers separate by tone, overlays by tint
or a dimmed page, and everything moves on real springs.

The `crumza` command copies components into your project as source you own, for React or plain HTML:

```sh
npx crumza init
npx crumza add button tabs dialog
```

How to use it, the commands and the brand variables: [packages/crumza/README.md](packages/crumza/README.md).

## This repository

| Folder                               | What it is                                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| [`packages/crumza`](packages/crumza) | The `crumza` command, published to npm. It carries the registry built from `packages/ui`.    |
| [`packages/ui`](packages/ui)         | Every component, laid out the way it lands in a project: `core/`, `lib/`, `components/`.     |
| [`apps/docs`](apps/docs)             | The component documentation, a plain HTML project that takes Crumza through the CLI.         |
| [`apps/react`](apps/react)           | A React project that takes Crumza through the CLI, with the React components' browser tests. |

`packages/ui/registry.json` lists every item and its files. `crumza build` checks that each file's imports stay inside
its item and the items it needs, writes a JavaScript twin of every TypeScript file, and puts the registry in
`packages/crumza/registry`.

## Development

Node 22.18 or later and pnpm.

```sh
pnpm install
pnpm validate   # Biome, build, types, unit tests, then the browser tests in Chromium and WebKit
pnpm build      # the generated core files, the registry and the CLI, then both test projects
```

Open `apps/docs/index.html` in a browser after a build. The browser tests in `apps/docs/tests` hold every component to
the house rules (no borders, shadows or focus rings, type on the scale, readable contrast, visible focus); those in
`apps/react/tests` check the React components.

## Status

`0.1.0-alpha.0`. MIT licensed.
