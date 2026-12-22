# Changelog

Each release lists what it adds. The release workflow publishes the section whose heading matches the tag as the
GitHub release, so keep each heading to the bare version.

## 0.1.0-beta.1

Fixes for Safari 27, and for a very fast Escape in React.

- **Bug fixes**: in Safari, a mouse at rest no longer takes the option the arrow keys are on, and spinners and the app
  shell no longer slow a large page down; in React, an Escape right behind the opening of a hover card or a context menu
  closes it.

## 0.1.0-beta.0

The first beta: 841 animated icons, React that works in server components, a command line and docs made for coding
agents, and every part checked again for keyboards, screen readers, touch and other languages.

- **Animated icons**: 841 icons for React and plain HTML, each under a name of its own, in line and solid styles,
  each moving on the kit's springs and each with its own docs page. `npx crumza add icon-<name>` adds one.
- **An icons page on crumza.com**: the field ripples under the pointer, the set rearranges as you search, and each icon
  opens on a stage with live controls.
- **A showcase of five desktop apps on crumza.com**: a code editor, a design tool, a document, a spreadsheet and
  slides, one below the other, each live in its own window with what to try in it and the parts it is made of.
- **React in Next.js server components**: components that keep state or handle events start with `'use client'`;
  the rest, and every icon, stay server components and send no script.
- **Desktop parts in React**: `useBehavior(ref, behavior)` wires a part's behaviour to an element React renders and
  undoes it on unmount. Every desktop part now has its own docs page, with its React use beside the plain HTML.
- **Your words, in any language**: no part puts English of its own on the page. Behaviours read every word they show
  or say from `data-label-*` attributes, and React components take them as props.
- **Numbers as the page writes them**: a spreadsheet cell opens for editing with the page's decimal mark and reads
  digits of any script, tables sort amounts written with a currency, a minus or brackets, and the canvas writes sizes
  in the page's digits.
- **A spreadsheet selection that carries its values**: `cz:select` brings the selected cells' values, so a status bar
  shows their sum in a few lines.
- **Docs for coding agents**: `npx crumza view <name>` prints an item's docs with every example, showing only your
  project's framework and importing the way your project resolves its Crumza folder, such as `@/crumza/...` in
  Next.js; guides and the libraries read the same way (`npx crumza view theming`). `npx crumza mcp` serves
  `search`, `view`, `add` and `info` over MCP, `init` writes a short Crumza section into `AGENTS.md`, and every docs
  page on crumza.com has a Markdown copy.
- **A command line agents can drive**: every command answers `--json` with one document, errors included, with a
  code, a message and a hint; exit codes say what happened; `crumza --help --json` describes every command and flag;
  a misspelt name gets a suggestion, and plain words such as `dropdown` find the part.
- **Updates that know your changes from ours**: Crumza keeps a record of what it wrote, so `npx crumza@latest update`
  brings every file you have not touched up to date, keeps the ones you changed, and names those both sides changed.
- **Search from the terminal**: `npx crumza search dropdown` finds the part by what people call it.
- **MCP for old and new clients**: `npx crumza mcp` speaks the 2026-07-28 protocol, which needs no handshake, and the
  versions before it; `view` answers with an item's docs alone, a fraction of the text it took.
- **A command line that distrusts what it is given**: registries are reached over https only, files land only inside
  your Crumza folder and never through a link, a `crumza.json` from someone else cannot send your app's secrets
  anywhere, and text from another registry reaches an agent marked as outside text.
- **`enhance()` keeps watching**: parts added to the page later are wired as they land, parts that leave are undone,
  and every behaviour puts back what it changed.
- **Keyboards and screen readers across the kit**: the spreadsheet is a grid you can work without a mouse, the canvas
  moves and resizes by keys, tables sort and scroll from the keyboard, focus always shows, changes are said aloud,
  and Windows High Contrast and right-to-left pages are drawn properly.
- **Touch across the kit**: hover belongs to a mouse or a pen, controls answer touch-down in the first frame, every
  target reaches 44 px, drags in scrolling lists wait for a resting finger, and thrown sheets and toasts keep their
  speed.
- **A select family drawn by the kit**: `select` with optional search, a new `multi-select` with chips, and
  `native-select` for the system picker. Both open as a bottom sheet on phones, and a combobox reads its options
  live.
- **Lists in their field's colour**: select, multi-select and combobox lists open in the colour of their field, through
  the new `--cz-list` and `--cz-list-plate` tokens.
- **Fields a script can set**: dispatch `cz:value-set` on a plain HTML select, multi-select, combobox or chip input and
  it takes the value at once, without firing `cz:change`, as a native field does.
- **Options from a server**: `filter={false}` on a combobox, `data-filter="none"` in plain HTML, leaves the matching to
  your page, and options that change while the list is open are shown and reached at once.
- **Colours that hold on any brand**: checks, switches, progress and counts take new indicator colours that keep their
  contrast whatever brand colour you choose.
- **Toasts and dialogs from markup alone**: a button with `data-toast` raises a toast, and a dialog's Cancel closes it
  even while a required field is empty.
- **Popovers and menus placed from markup**: `data-side` and `data-align` open a plain HTML popover or menu above its
  trigger, centred on it or at its end, as `side` and `align` do in React, and it still flips to stay on screen.
- **Tab bars that answer the finger**: a tapped tab takes its place before the next page loads, and peer pages fade
  through.
- **Browsers**: Chrome and Edge 125, Safari 18 and Firefox 128 or later, the oldest versions the colour system works
  in.
- **A tested browser floor**: every change is tested on those oldest engines too, with the docs suite on Chromium 125
  and colours, placement, dialogs and motion checked on Firefox 128 and WebKit 18.0.
- **Verifiable releases**: each release is published to npm from CI with provenance, from a tag in this repository.
- Bug fixes.

## 0.1.0-alpha.2

Crumza for web, desktop and mobile, with a gallery you can try and motion that holds up when people change their mind.

- **Chip input** for React and plain HTML: typed or pasted values become chips that pop in, slide and shrink away.
  Email validation, a configurable separator list, form values under `name`, and screen readers hear which chips are
  not valid.
- **Page and panel transitions**: `pageTransitions()` and `transitionPanel()` in `lib/motion`. Pages hand over with the
  browser's own view transitions, and panels slide in the direction of the tab.
- **Motion you can interrupt**: a dialog dismissed while opening reverses from where it is, a reordered list lands from
  where its items are painted, and the travelling highlight stays bounded on long jumps.
- **Reduced motion for every kind of change**: `--cz-shift` and `--cz-layout` drop rotations, row growth and side
  switches along with distance.
- **Light type everywhere**: every text and label is weight 400.
- **crumza.com**: a gallery of every component, a showcase of working apps, and docs that work with JavaScript off.
- Bug fixes.

## 0.1.0-alpha.1

Crumza is made for every screen, desktop apps first.

- **[crumza.com](https://crumza.com)**: the website, with docs for every component.
- **Desktop parts**: a menu bar whose menus morph from one to the next, menus with submenus, check and radio rows and
  key hints, a context menu, a toolbar, a title bar for frameless windows, split panes, a sidebar and an activity bar,
  a tree, document tabs, a status bar, scrub fields, a colour picker, an inspector, a canvas, a ribbon, a spreadsheet
  with formulas, a sortable list and a find bar.
- **Desktop density by default**: 13 and 11 px type and 24, 28 and 32 px controls. `data-cz-density="comfortable"`
  gives websites and touch screens the roomier size.
- **Black and white**: `npx crumza init --brand plain`.
- **Tailwind is optional**: Crumza is plain CSS. In a Tailwind 4 project, `init` keeps the layers in order, and
  `npx crumza init --tailwind` gives your brand to Tailwind's theme.
- **Every labelled control** has sides exactly twice the space above and below its label.
- Bug fixes.

## 0.1.0-alpha.0

The first release of the `crumza` CLI.

- **Components as source you own**: `init`, `add`, `remove`, `list`, `view`, `diff`, `info` and `build` copy each
  component into your project, for React or plain HTML, with no runtime dependency besides React.
- **React components for every item**, keeping their state in React, controllable where the docs list a value and its
  change callback, and rendering the same markup and ARIA as the HTML.
- **One brand colour**: `--cz-brand-*` variables set every colour scale, live in the browser, in light and dark mode,
  with readable contrast worked out in CSS.
- **Real springs**: motion that keeps its velocity when its target changes, in script and in CSS.
- **Other registries** attach under a namespace in `crumza.json`, with keys read from the environment.
- **JavaScript twins** of every TypeScript file, for projects without TypeScript.
- Bug fixes.
