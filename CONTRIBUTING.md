# Contributing to Crumza

Thank you for helping. Bug reports, component requests and pull requests are all welcome. For a security problem,
follow [SECURITY.md](SECURITY.md) instead of opening an issue.

## Setup

You need Node 22.18 or later and pnpm (the version in `package.json`'s `packageManager`; `corepack enable` picks it up).

```sh
pnpm install
pnpm exec playwright install chromium webkit firefox
pnpm validate
```

`pnpm validate` runs everything CI runs: Biome (warnings fail it), the build, the types, the unit tests, then the
browser tests. `pnpm build` alone writes the generated core files, the registry and the CLI, then builds the docs, React
and site projects, each of which takes Crumza through the CLI. Open `apps/docs/index.html` after a build to see every
component on one page.

Linux wraps text differently from macOS, and the house rules test catches it. If you can, run the CI workflow under
Linux with [act](https://github.com/nektos/act) before you push.

On a pull request, CI always runs lint, types and the unit tests, and of the browser suites only those your change can
break: a change to the website runs the website's, a change to the kit runs them all. `.github/scripts/affected.ts` holds
the rules, and a unit test fails when one app starts to import from another without a rule for it. Main runs everything on
every commit, and a release waits for that.

### The browser floor

The oldest browsers Crumza supports are set once, in `packages/ui/browsers.json`: the builds target them, the READMEs
state them, and a CI job of its own, which `pnpm validate` leaves out, tests on exactly those versions. To run it
yourself after `pnpm build`, download the floor's browsers once with `pnpm --filter @crumza/floor browsers`, then run
`pnpm --filter @crumza/floor test` and `pnpm --filter @crumza/docs e2e:floor`.

## House rules

`AGENTS.md` holds the full list; these are the ones a pull request most often trips over. The browser tests enforce most
of them.

- No borders, shadows or focus rings. Layers separate by tone; focus shows the way hover does.
- Text is weight 400 everywhere, in the type sizes the tokens define, in sentence case, with no letter spacing.
- Every `:hover` style sits inside `@media (hover: hover)`, and every target is at least 44 px under
  `(pointer: coarse)`.
- Use logical properties (`inset-inline-start`, `padding-inline`) so right-to-left pages mirror, and take colours from
  tokens (`--cz-tone-*`), never hard-coded values.
- Motion runs on the springs in `packages/ui/src/lib/motion/spring.ts`, and reduced motion drops every distance.
- No runtime dependency besides React. Prefer native elements and CSS.
- No decoration nobody asked for: no status dots, glows or ornaments beside text. A state is a word.
- No em dashes in code or docs. Write `Crumza` and `crumza` exactly.
- Generated files are never edited by hand: `packages/ui/src/core/brand.css` and `core/springs.css`.
- Write the test first, and test core behaviour only. A test that walks a page asserts that it reached the end.

## Adding a component

1. Write it in `packages/ui/src/components/`: `<name>.css` for every framework, `<name>.tsx` for React and `<name>.ts`
   for plain HTML, whose `export const behavior` `enhance()` wires. The React component renders the same elements,
   classes, `data-*` attributes and ARIA as the HTML. One that keeps state or handles events starts with
   `'use client';`.
2. Add an item to `packages/ui/registry.json`: type `component`, the items it needs under `registryDependencies`, and
   its files, with the `.ts` behaviour marked `"framework": "html"`. Imports stay inside the item and the items it
   needs; `crumza build` refuses anything else.
3. Write its docs page, a `ComponentDoc` in `apps/site/src/docs/components/<name>.ts`, and list it in that folder's
   `index.ts`. Each example's HTML is its live preview, and its React code is compiled against the real components.
4. Put its markup on `apps/docs/index.html` so the house rules tests reach it, and add browser tests for what it does.
5. Logic that React and plain HTML share goes in one pure module with unit tests.

## Adding an icon

1. Draw it in `packages/ui/src/icons/`: `<name>.css` for its motion, `<name>.tsx` for React and `<name>.ts` for plain
   HTML. Both must draw the same parts in the same order; `packages/ui/tests/icons.test.ts` checks it.
2. Add an item named `icon-<name>` to `packages/ui/registry.json`: type `icons`, needing `core` and `icon`.
3. Describe it in `apps/site/src/docs/icons/<name>.ts` as an `IconDoc`, with a line for how it moves and at
   least three words people search for, and list it in that folder's `index.ts`. Every drawing is an icon of its own,
   with its own name, files and page, however close it is to another.

Draw every icon yourself: do not trace one or copy its path data from another icon set, whatever that set's licence.
If a drawing does start from someone else's, say so in the pull request, keep their notice in the icon's files and add
it to [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); `packages/ui/tests/notices.test.ts` holds the two together.
An icon of a company's mark goes in the group `Brands and social` with the tag `brand`, so its docs say whose mark it
is.

## Pull requests

Keep a pull request to one change, say what it changes and how you checked it, and run `pnpm validate` first. The title
is a plain sentence about what changes for people who use Crumza.

By contributing you agree that your work is released under the [MIT licence](LICENSE), and that you follow the
[code of conduct](CODE_OF_CONDUCT.md).
