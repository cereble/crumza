# @crumza/ui

Crumza's components as CSS classes, with a motion module and behaviours that bring them to life. No borders and no
shadows: every layer is paper with a little more or less ink in it. Everything moves on real springs.

```js
import '@crumza/ui/crumza.css';
import { enhance } from '@crumza/ui/behaviors';

const undo = enhance(); // wires every component on the page; call undo() to remove it all
```

```css
:root {
  --cz-brand-primary: #245c46; /* every colour follows, live */
}
```

## Entry points

| Import                                               | What it is                                                                |
| ---------------------------------------------------- | ------------------------------------------------------------------------- |
| `@crumza/ui/crumza.css`, `@crumza/ui/crumza.min.css` | Every component, in the `crumza` cascade layer, so app styles always win. |
| `@crumza/ui/behaviors`                               | `enhance()` and one function per component, each returning a disposer.    |
| `@crumza/ui/motion`                                  | The motion module the behaviours are built on, for your own components.   |
| `@crumza/ui/brand`                                   | The brand recipe in JavaScript: `defineBrand`, `brandStyle`, `brandCss`.  |

Nothing touches `window` or `document` until it is called, so everything is safe to import during server rendering.

## Brand

Set `--cz-brand-*` variables and the stylesheet computes every colour from them, live, in light and dark mode:

| Variable                                             | What it sets                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------- |
| `--cz-brand-primary`                                 | The brand colour. The greys take its hue. Default: Mochi's.       |
| `--cz-brand-secondary`, `--cz-brand-accent`          | More brand colours; without them, the greys and the primary.      |
| `--cz-brand-danger`, `-warning`, `-success`, `-info` | Status colours.                                                   |
| `--cz-brand-paper`, `--cz-brand-ink`                 | The brand's own page and text colours.                            |
| `--cz-brand-<any>-dark`                              | Any of the above for dark mode; without it, a light tone of each. |

They work on `:root`, on any element whose inline style sets one, and inside `[data-cz-theme]`. Out come twelve steps
per colour, `--cz-<colour>-1` to `--cz-<colour>-12`, and `--cz-on-<colour>` for labels on steps 9 and 10:

| Steps    | Use                                                                           |
| -------- | ----------------------------------------------------------------------------- |
| 1 and 2  | Pages. Neutral step 1 is the paper.                                           |
| 3 to 5   | Soft fills, from resting to hover to pressed.                                 |
| 6 and 7  | Quiet separations.                                                            |
| 8        | Outlines, 3:1 on steps 1 and 2.                                               |
| 9 and 10 | Solid fills and their hover. Step 9 is the brand colour wherever labels read. |
| 11       | Text, 4.5:1 on steps 1 to 5.                                                  |
| 12       | Strong text, 7:1 on steps 1 and 2. Neutral step 12 is the ink.                |

How: backgrounds mix the page with a tint of the colour, so they step away from the brand's own paper. Everything that
must be read is set by WCAG luminance in CSS relative colour syntax, so its contrast is exact, not estimated.

`@crumza/ui/brand` runs the same recipe in JavaScript. `defineBrand({ primary: '#2a78d6' })` returns every step as
hex, and warns where a guideline colour had to move (here, white labels read 4.42:1 on `#2a78d6`, so the fill is a
shade deeper). `brandStyle(input)` returns the variables for an inline style, and `brandCss(input)` returns them as a
rule.

## Attributes

| Attribute                                                                | Where                    | Effect                                                                               |
| ------------------------------------------------------------------------ | ------------------------ | ------------------------------------------------------------------------------------ |
| `data-mode="light \| dark"`                                              | Any element              | The mode for that subtree. Without it, the system's.                                 |
| `data-cz-corners="rounded \| squircle \| sharp"`                         | Any element              | The corner style for that subtree.                                                   |
| `data-tone="primary \| neutral \| danger \| warning \| success \| info"` | Any element              | The colour of buttons, badges, checks, switches, sliders, progress and links inside. |
| `data-motion="reduce"`                                                   | Any element              | Reduced motion for that subtree, as the system setting does for the page.            |
| `dir="rtl"`                                                              | Any element              | Mirrors switches, sliders, fields, toasts and arrows.                                |
| `data-variant`, `data-size`                                              | Buttons, badges, avatars | `solid`, `soft`, `ghost`; `sm`, `lg`.                                                |
| `data-icon-motion="nudge \| turn \| tilt"`                               | Buttons                  | The icon's move on hover.                                                            |
| `data-cz-sidenav="open \| rail"`, `data-cz-sidenav-key`                  | `.cz-app`                | The side nav's state (kept by the shell behaviour) and where it is remembered.       |
| `data-contained`                                                         | `.cz-app`                | The shell fills its own box, `--cz-app-h` tall, instead of the window.               |
| `data-label-open`, `data-label-rail`                                     | `.cz-sidenav-toggle`     | The collapse button's words in each state.                                           |

Custom properties a page may set: `--cz-value` (0 to 1) on `.cz-progress`, and `--cz-index` to stagger items such as
the theme toggle's rays or an avatar group.

## Fields

A field is a `div` with a `<label for>`, so hints, errors and buttons never become part of the control's name:

```html
<div class="cz-field">
  <label class="cz-field-label" for="email">Email</label>
  <input class="cz-input" id="email" type="email" aria-describedby="email-hint">
  <span class="cz-field-hint" id="email-hint">We never share it.</span>
  <span class="cz-field-reveal"><span class="cz-field-error">Enter a full email address.</span></span>
</div>
```

`setInvalid(field, true)` sets `aria-invalid` on the control, adds the error to its description, opens the error and
shakes the control once. The look follows `aria-invalid`, so a server-rendered invalid field shows its error too.

## App shell

A side nav, a top bar and the main area in one full-height grid; on phones (under 720 px) a tab bar at the foot takes
the side nav's place. Every word comes from the page.

```html
<div class="cz-app" data-cz-sidenav-key="acme-sidenav">
  <div class="cz-sidenav">
    <div class="cz-sidenav-head">
      <button class="cz-switcher" type="button" popovertarget="workspaces">
        <span class="cz-avatar" aria-hidden="true">A</span><span class="cz-nav-label">Acme</span>
      </button>
    </div>
    <nav class="cz-sidenav-body" aria-label="Acme">
      <a class="cz-nav-item" href="/files" aria-current="page">
        <svg aria-hidden="true">…</svg><span class="cz-nav-label">Files</span><span class="cz-nav-count">12</span>
      </a>
      <div class="cz-nav-section">
        <span>Teams</span>
        <button class="cz-nav-action" type="button" aria-label="New team"><svg aria-hidden="true">…</svg></button>
      </div>
    </nav>
  </div>
  <header class="cz-topbar">
    <button class="cz-button cz-sidenav-toggle" type="button" data-variant="ghost" data-tone="neutral" data-icon
      data-label-open="Collapse sidebar" data-label-rail="Open sidebar" aria-label="Collapse sidebar"><svg aria-hidden="true">…</svg></button>
    <span class="cz-topbar-title">Files</span><div class="cz-topbar-actions">…</div>
  </header>
  <main class="cz-main">…</main>
  <nav class="cz-tabbar" aria-label="Acme"><a class="cz-tabbar-item" href="/files" aria-current="page"><svg aria-hidden="true">…</svg><span>Files</span></a></nav>
</div>
```

The side nav is open or a rail of icons, shown as `data-cz-sidenav` on the app. The collapse button switches it, with
the page's words for each state, and the choice is remembered under the app's `data-cz-sidenav-key` (or `cz-sidenav`).
The button leads the top bar, its icon on the main area's start line and 16 px before the title; a phone shows none.
Tablets (720 to 1023 px) start in the rail until someone keeps it open. Resting on the rail for 100 ms, or Tabbing into
it, peeks it open over the main area, which does not move; in the rail each item names itself in a tooltip. Items
without an icon are sub-items: they start at the labels and fold away in the rail. With `data-contained` the shell fills
its own box (`--cz-app-h`) and scrolls inside it. On a page with `viewport-fit=cover`, the tab bar grows by the
safe-area inset so it clears an iPhone's home indicator.

## Behaviours

`enhance()` wires all of these; each can also be called on its own.

- Controls: `segmented`, `chip`, `slider`, `clearButton`, `numberField`, `codeInput`, `select`, `multiSelect`,
  `combobox`, `chipInput`, plus `setInvalid`, `setCodeState`, `setButtonState` and `busyGuard`.
- Navigation: `tabs`, `accordion`, `nav`, `pagination`, `toolbar`, and `shell` for the app shell.
- Overlays: `popover`, `menu`, `contextMenu`, `dialog`, `sheet`, `commandPalette`, `hoverCard`.
- Display: `table`, `alert`, `stat`, `keys`, `composer`, `chatLog`.
- Theme: `setMode`, `currentMode`, `setCorners`, `themeToggle`, and `themeScript`, an inline script for the document
  head that sets the remembered mode and corners before the first paint.

Events bubble from the component:

| Event         | Detail                                                                                                |
| ------------- | ----------------------------------------------------------------------------------------------------- |
| `cz:select`   | Menus, the context menu, the command palette and the combobox: `{ item, value, label }`.              |
| `cz:change`   | Tabs: `{ tab }`. Select: `{ value }`. Multi select and chip input: `{ value }`, every value in order. |
| `cz:press`    | Chips: `{ pressed }`.                                                                                 |
| `cz:page`     | Pagination: `{ page }`.                                                                               |
| `cz:complete` | Code input: `{ value }`.                                                                              |
| `cz:send`     | Chat composer: `{ text }`.                                                                            |
| `cz:dismiss`  | Alerts, before they fold away.                                                                        |
| `cz:sidenav`  | The app shell, when its side nav folds or opens: `{ state }`.                                         |

## Motion

- `Spring`: keeps its velocity when its target changes mid-flight; all springs share one animation frame loop.
- `SPRING`: the named springs. The CSS tokens `--cz-snappy`, `--cz-smooth`, `--cz-lively` and `--cz-pop` are generated
  from them, so script and stylesheet move alike. `--cz-shift` moves a part that must change place, such as a switch's
  thumb, and `--cz-layout` a size or layout change; under reduced motion both land at once.
- `springEasing(config)`: a spring as a CSS `linear()` easing for the Web Animations API.
- `glide(host, options)`: one plate for hover and selection that stretches as it travels.
- `transitionPanel(panel, step)`: the panel a tab shows enters from the side the choice moved to.
- `pageTransitions()`: page changes as view transitions, with `@view-transition { navigation: auto; }` in both
  documents. The next page opens from the foot of the viewport, a step back uncovers the page before, and a link's
  preview (`data-cz-origin`) travels to the page that shows it (`data-cz-detail`).
- `tooltips`, `toaster`, `openFrom` and `closeTo`, `expand` and `collapse`, `reorder`, `resize`, `roll`, `countTo`,
  `shake`, `spotlight`, `reveal`.
- `calm(element?)`: true under reduced motion. Every effect lands at once when it is.

Every effect returns a Promise that resolves when it has landed; every setup returns a disposer.

## Accessibility

- Focus is always visible without a ring: each control shows it the way it shows hover, and a plate deepens under a
  focused choice.
- Toasts are announced politely, or at once with `urgent`. Their timers pause while hovered or focused, and while a
  modal dialog is open they move into it so their actions stay usable.
- Tooltips can be hovered. Menus take focus when they open, from the keyboard or from assistive technology.
- Forced colours draws edges, rings and highlights. Reduced motion drops every distance and size change.
