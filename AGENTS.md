# Working on Crumza

- Layout: `packages/crumza` (the `crumza` CLI, published to npm, zero runtime dependencies), `packages/ui` (every
  item, laid out as it lands in a project: `core/`, `lib/`, `components/`, listed in `registry.json`), `apps/docs`
  (component documentation, a plain HTML project) and `apps/react` (a React project). Both apps take Crumza through
  the CLI on every build. pnpm workspace, TypeScript run directly by Node 22.18 or later.
- A component is `components/<name>.css` for every framework, `<name>.tsx` for React and `<name>.ts` for plain HTML
  (its behaviour, wired by `enhance()` through `export const behavior`). The React component renders the same
  elements, classes, `data-*` attributes and ARIA as the HTML markup in the docs, keeps its state in React
  (controllable where the docs list a value and its change callback), and runs the same `lib/motion` calls from
  effects. Nothing touches `window` or `document` during render.
- Imports inside `packages/ui/src` keep their `.ts` and `.tsx` extensions; the registry build rewrites them. A file
  may import only from its own item and the items it needs; `crumza build` refuses anything else.
- Every stylesheet opens with `@layer crumza.tokens, crumza.base, crumza.components;` and wraps its rules in its layer.
  Components are imported in name order, so no rule may depend on another component's file coming first: a variant
  beats its base by specificity, never by order.
- Brand: `--cz-brand-*` variables in, every colour scale out, computed live by the browser. The recipe is written once
  in `packages/ui/src/lib/brand/recipe.ts` and runs twice: as CSS (`css.ts`, generated into `core/brand.css`) and as
  numbers (`brand.ts`, `defineBrand`). The browser tests check the two agree.
- Base look (IP, 2026-11-13): Mochi, with no borders and no shadows. Layers separate by tone, overlays by tint,
  inversion or a dimmed page; focus shows the way hover does, never as a ring. Corners are rounded, squircle or sharp.
  Glass may return later as an optional style.
- Type: 14 and 12 px, one 20 px display size for leading numbers only. Weights 400 and 500. Sentence case, no
  capitals, no letter spacing. Controls 28, 32 and 40 px; side padding 1.5 to 2 times the top.
- No decoration nobody asked for (IP, 2026-11-22: "we never add that unless asked", humans read it as AI slop): no
  dots, pulsing or glowing live dots, status dots, bullet marks or other ornaments beside text or numbers unless the
  person asks for one. A state is a word. The presence dot in `avatar.css` is for an avatar's online state, when a
  product asks for it; a radio's dot and a switch's thumb are parts of controls; a list in long-form text keeps its
  markers.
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
  WebKit. The browser tests fail on any border, shadow, focus ring, off-scale type, weak contrast or invisible focus.
- Tests: only ones that pin down core behaviour; none for copy or layout trivia.
- Do not commit, push or publish without explicit approval. Never copy reference repositories, credentials or private
  plans into this public repository.
- Examples and installation instructions must match real exports. Use `Crumza` and `crumza` exactly. No em dashes in
  code or documentation.
