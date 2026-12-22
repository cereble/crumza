# Working on Crumza

- Layout: `packages/crumza` (the `crumza` CLI, published to npm, zero runtime dependencies), `packages/ui` (every item,
  laid out as it lands in a project: `core/`, `lib/`, `components/`, listed in `registry.json`), `apps/docs` (every
  component on one plain HTML page, the bed for the browser tests), `apps/react` (a React project), `apps/site`
  (crumza.com: the home page and the docs, whose pages are data in `src/docs/`) and `apps/floor` (the checks on the
  oldest browsers supported). The first three take Crumza through the CLI on every build. pnpm workspace, TypeScript
  run directly by Node 22.18 or later.
- Docs pages: a component page is a `ComponentDoc` in `apps/site/src/docs/components/<slug>.ts`; each example's HTML
  is its live preview and its HTML code, and its React module is compiled against the real components by
  `apps/site/scripts/check-snippets.ts` (part of the site's typecheck).
- A component is `components/<name>.css` for every framework, `<name>.tsx` for React and `<name>.ts` for plain HTML
  (its behaviour, wired by `enhance()` through `export const behavior`). The React component renders the same
  elements, classes, `data-*` attributes and ARIA as the HTML markup in the docs, keeps its state in React
  (controllable where the docs list a value and its change callback), and runs the same `lib/motion` calls from
  effects. Nothing touches `window` or `document` during render.
- A React component that keeps state or handles events starts with `'use client';`, so it works from a server
  component in the Next.js App Router. One that only draws markup does not, and imports nothing that holds a hook
  (`cx` comes from `lib/cx.ts`). `packages/ui/tests/client.test.ts` holds both.
- `enhance()` keeps watching the page: parts that leave are undone and wired again when they return, so a behaviour's
  disposer undoes everything it did. What a behaviour makes while it wires is never wired again; a part it makes
  later must not match another behaviour's selector.
- Imports inside `packages/ui/src` keep their `.ts` and `.tsx` extensions; the registry build rewrites them. A file
  may import only from its own item and the items it needs; `crumza build` refuses anything else.
- Every stylesheet opens with `@layer crumza.tokens, crumza.base, crumza.components;` and wraps its rules in its layer.
  Components are imported in name order, so no rule may depend on another component's file coming first: a variant
  beats its base by specificity, never by order.
- Brand: `--cz-brand-*` variables in, every colour scale out, computed live by the browser. The recipe is written once
  in `packages/ui/src/lib/brand/recipe.ts` and runs twice: as CSS (`css.ts`, generated into `core/brand.css`) and as
  numbers (`brand.ts`, `defineBrand`). The browser tests check the two agree.
- Base look: the default sage palette, with no borders and no shadows. Layers separate by tone, overlays by tint,
  inversion or a dimmed page; focus shows the way hover does, never as a ring. Corners are rounded, squircle or sharp.
  Glass may return later as an optional style.
- Crumza is made for desktop apps first. Density is desktop by default: 13 and 11 px type, controls 24, 28 and 32 px,
  corners a step smaller; `data-cz-density="comfortable"` (any element; touch screens by default) is the web's 14 and
  12 px with 28, 32 and 40 px controls. One 20 px display size for leading numbers only. Weight 400
  for all text, labels included, never heavier. Sentence case, no capitals, no letter spacing. Write sizes from the
  height and type tokens so they follow density. Every labelled control's sides are exactly twice the space above and
  below its label, written as the height less the line height; the rules test fails at anything else.
- Desktop parts share one motion language: one surface travels (menus morph along a menu bar, a context menu blooms
  from the pointer), one plate glides, layout never jumps (FLIP), dragged things have mass, numbers roll.
  The sample apps live in `apps/site/src/apps/` (markup and a wire function each), shared by the home page board and
  the playgrounds that `apps/docs` builds into `dist/` (desktop, design, docs-app, sheets, slides, harbor).
- No decoration nobody asked for, since people read ornament they did not ask for as filler: no dots, pulsing or glowing
  live dots, status dots, bullet marks or other ornaments beside text or numbers unless the person asks for one. A state
  is a word. The presence dot in `avatar.css` is for an avatar's online state, when a product asks for it; a radio's dot
  and a switch's thumb are parts of controls; a list in long-form text keeps its markers.
- Motion: real springs from `SPRING` in `packages/ui/src/lib/motion/spring.ts`; the CSS spring tokens are generated
  from it. Distances and size changes are multiplied by `--cz-travel`, so reduced motion (the media query or
  `data-motion="reduce"`) drops them. Keyboard changes land at once.
- Use logical properties (`inset-inline-*`, `padding-inline-*`, `text-align: start`) and `--cz-dir` for movement
  with a side, so right-to-left pages mirror. Component colours read `--cz-tone-*` so `data-tone` reaches them.
- Generated files, never edited by hand: `packages/ui/src/core/brand.css` (from the brand recipe) and
  `core/springs.css` (from `SPRING`).
- Prefer native elements and CSS. No runtime dependency besides React, and no headless library, without explicit
  approval.
- Run `pnpm validate` before delivery: Biome, build, types, unit tests, then the browser tests in Chromium and
  WebKit. The browser tests fail on any border, shadow, focus ring, off-scale type, weak contrast or invisible focus,
  and on any page that breaks a word inside itself, scrolls sideways or shows an empty table column. Before a push, run
  the CI workflow under Linux with act as well: Linux wraps text differently, and the house rules test catches it.
- CI leaves out the browser suites a pull request cannot break. An app that starts to import from another needs a rule in
  `.github/scripts/affected.ts`; its test names the files that have none. Every browser test stands alone, in any order,
  since CI shares each suite out over several machines.
- Touch: hover belongs to a mouse or a pen. Every `:hover` style sits inside `@media (hover: hover)`, and hover-driven
  motion (plates, tooltips, peeks, hover cards, menu bars) ignores `pointerType` touch; under a finger a plate moves
  only when the choice does. Every pressable control answers touch-down in the first frame with `:active` on the
  springs. A drag sets `touch-action` to exactly what it owns (`none` on a handle, `pan-y` for a sideways drag in a
  scrolling page), ends on `pointercancel` as on `pointerup`, and in a list that scrolls starts only after a finger
  rests (`dragHold`). Scrolling overlays use `overscroll-behavior: contain`. Nothing is reachable only by hover:
  hover-revealed actions show under `(hover: none)`, and tooltips come from a resting finger, never a tap. Under
  `(pointer: coarse)` every target is at least 44 x 44 px (an invisible hit area where the drawn size is the design,
  `--cz-touch-row` for stacked rows), and fields type at `--cz-field-text`, 16 px, under which Safari on iPhone zooms
  in; these are the touch exceptions to the sizes above. A throw hands its release speed (`Throw`) to its spring.
  `apps/docs/tests/touch.spec.ts` pins this.
- Forced colours (Windows contrast themes): change a part's tokens to system colours (`--cz-ink: CanvasText`,
  `--cz-focus: Highlight`) rather than writing each state again, name the system colour on every mark a pseudo-element
  or a gradient draws, and give a row filled with `Highlight` `forced-color-adjust: none`, or the browser draws a plate
  over its words. `apps/docs/tests/forced-colours.spec.ts` finds every look written there and fails when one does not
  show.
- A plain HTML field that holds a value can be set from the page by an event dispatched on its root (`cz:value-set`,
  `cz:color-set`). It takes the value at once and fires no change event, as a native field fires none when a script
  sets its `value`.
- Pages: a link in a persistent bar (`data-cz-persist`) or a list of sibling pages (`data-cz-peers`) marks its place
  the moment it is pressed and the pages fade through as peers; the forward reveal is for opening something from a
  page. A tab change never waits on the network to answer the finger.
- Change the rule you mean to change. Never append an override block to the end of a stylesheet: it wins or loses on
  specificity by accident, as the switch's focus colour and the forced-colours fixes showed.
- Logic that React and plain HTML share lives in one pure module with unit tests, as `chip-list.ts` does for the chip
  input. A test that walks a page walks to its end and asserts that it got there.
- Release by pushing a version tag on main: `.github/workflows/release.yml` waits for CI on that commit, packs,
  publishes `crumza` to npm with provenance and writes the GitHub release from `CHANGELOG.md` (see `RELEASING.md`).
  Then deploy the site (`pnpm --filter @crumza/site run deploy` refuses while npm serves a different registry, so
  crumza.com never documents what `npx crumza` cannot add). The changelog lists features, with one "Bug fixes" line per
  release.
- Tests: only ones that pin down core behaviour; none for copy or layout trivia.
- Do not commit, push or publish without explicit approval. Never copy reference repositories, credentials or private
  plans into this public repository.
- Examples and installation instructions must match real exports. Use `Crumza` and `crumza` exactly. No em dashes in
  code or documentation.
