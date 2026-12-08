import { DEFINITION, GITHUB } from '../site.ts';

const icon = (name: string): string => `<svg class="cz-icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const TICK =
  '<svg class="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const BOX =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="cz-tick" d="M5 12.5l4.5 4.5L19 7.5"/><path class="cz-dash" d="M6 12h12"/></svg>';
const COPY_ICON =
  '<svg class="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><g class="cz-copy-idle"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></g><path class="cz-copy-done" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** An inline value to copy, such as a command, inside the sentence that asks for it. */
const copy = (value: string): string =>
  `<button type="button" class="cz-copy" aria-label="Copy ${value}"><code>${value}</code>${COPY_ICON}<span class="cz-sr" aria-live="polite"></span></button>`;

/** The colours a visitor can try. Mochi is Crumza's own. */
export const PRESETS: readonly (readonly [string, string])[] = [
  ['Mochi', '#66736c'],
  ['Coral', '#ff7b50'],
  ['Ocean', '#2a78d6'],
  ['Grape', '#7c3aed'],
  ['Lime', '#84cc16'],
  ['Ink', '#1f2937'],
];

/** The nine colour families the recipe gives, in the order the scale wall shows them. */
const FAMILIES: readonly (readonly [string, string])[] = [
  ['primary', 'Primary'],
  ['secondary', 'Secondary'],
  ['accent', 'Accent'],
  ['neutral', 'Neutral'],
  ['danger', 'Danger'],
  ['warning', 'Warning'],
  ['success', 'Success'],
  ['info', 'Info'],
];

// The files `npx crumza add dialog` writes into a project that has run init: the run the film replays.
const FILM_FILES: readonly (readonly [string, string])[] = [
  ['lib/motion', 'animate.ts'],
  ['lib/motion', 'dialog.ts'],
  ['lib/motion', 'effects.ts'],
  ['lib/motion', 'env.ts'],
  ['lib/motion', 'glide.ts'],
  ['lib/motion', 'index.ts'],
  ['lib/motion', 'layout.ts'],
  ['lib/motion', 'reveal.ts'],
  ['lib/motion', 'spring.ts'],
  ['lib/motion', 'tooltips.ts'],
  ['lib', 'dom.ts'],
  ['lib', 'react.ts'],
  ['components', 'dialog.css'],
  ['components', 'dialog.tsx'],
];

const SPRINGS: readonly (readonly [string, string])[] = [
  ['snappy', 'Snappy: presses and small moves land fast, no overshoot.'],
  ['smooth', 'Smooth: panels and plates, settled and calm.'],
  ['lively', 'Lively: a touch of overshoot for things that arrive.'],
  ['pop', 'Pop: the bounce of something new.'],
];

const TONES: readonly (readonly [string, string])[] = [
  ['page', 'The page'],
  ['raised', 'A card on it'],
  ['field', 'A field in the card'],
  ['pressed', 'A pressed control'],
  ['overlay', 'An overlay above it all'],
];

const hero = `
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero-pin">
    <div class="hero-copy">
      <h1 id="hero-title" class="display">One colour.<br>A whole interface.</h1>
      <p class="hero-lede">${DEFINITION}</p>
      <div class="dial" role="group" aria-labelledby="dial-label">
        <p id="dial-label" class="dial-label">Pick a colour. Everything on this page follows it.</p>
        <div class="cz-segmented dial-presets" role="radiogroup" aria-label="Brand colours">
          ${PRESETS.map(
            ([name, hex], i) =>
              `<label><input type="radio" name="brand" value="${hex}"${i === 0 ? ' checked' : ''}><span class="dial-swatch" style="--swatch: ${hex}" aria-hidden="true"></span><span class="dial-name">${name}</span></label>`,
          ).join('')}
        </div>
        <input class="dial-hue" type="range" min="0" max="359" step="1" value="150" aria-label="Any hue">
      </div>
      <p class="hero-start">Start with ${copy('npx crumza init')}, then add only what you need.</p>
      <div class="hero-actions">
        <a class="cz-button" data-variant="solid" data-size="lg" data-icon-motion="nudge" href="/docs/">See every component${icon('i-arrow')}</a>
        <a class="cz-button" data-variant="soft" data-tone="neutral" data-size="lg" href="${GITHUB}">${icon('i-github')}GitHub</a>
      </div>
    </div>
    <div class="stage" data-stage>
      <div class="stage-scene" data-scene>
        <div class="stage-layer" data-depth="0">
          <div class="stage-window">
            <div class="stage-bar">
              <span class="stage-title">Harbor</span>
              <span class="stage-search">${icon('i-search')}Search projects</span>
              <div class="cz-avatar-group" data-tips>
                <span class="cz-avatar" data-size="sm" role="img" aria-label="Asha Rao" data-tip="Asha Rao" style="--cz-index: 0">AR</span>
                <span class="cz-avatar" data-size="sm" data-tone="info" role="img" aria-label="Mira Kale" data-tip="Mira Kale" style="--cz-index: 1">MK</span>
                <span class="cz-avatar" data-size="sm" data-tone="warning" role="img" aria-label="Jon Silva" data-tip="Jon Silva" style="--cz-index: 2">JS</span>
              </div>
            </div>
          </div>
        </div>
        <div class="stage-layer" data-depth="1">
          <div class="cz-stat stage-stat">
            <span class="cz-stat-label">Revenue this month</span>
            <div class="cz-stat-row"><span class="cz-stat-value" data-value="48210" data-prefix="$">$48,210</span><span class="cz-badge cz-stat-delta" data-tone="success">${icon('i-arrow-up')}12%</span></div>
            <svg class="cz-spark" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path class="cz-spark-area" d="M0 30 L12 26 L25 28 L37 20 L50 22 L62 14 L75 16 L87 9 L100 6 L100 36 L0 36 Z"/><path class="cz-spark-line" d="M0 30 L12 26 L25 28 L37 20 L50 22 L62 14 L75 16 L87 9 L100 6"/></svg>
          </div>
        </div>
        <div class="stage-layer" data-depth="2">
          <div class="stage-controls">
            <div class="cz-segmented" role="radiogroup" aria-label="Period">
              <label><input type="radio" name="stage-period">Day</label>
              <label><input type="radio" name="stage-period" checked>Week</label>
              <label><input type="radio" name="stage-period">Month</label>
            </div>
            <!-- biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its checked state -->
            <label class="cz-switch"><input type="checkbox" role="switch" checked>Live updates</label>
            <span class="cz-slider-wrap"><input class="cz-slider" type="range" min="0" max="100" value="64" aria-label="Goal"><output class="cz-slider-bubble">64</output></span>
          </div>
        </div>
        <div class="stage-layer" data-depth="3">
          <div class="stage-front">
            <div class="stage-toast"><span>Changes saved</span><button type="button" class="stage-undo">Undo</button></div>
            <div class="stage-buttons">
              <button type="button" class="cz-button" data-variant="soft" data-tone="neutral">Preview</button>
              <button type="button" class="cz-button" data-variant="solid">Publish</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

const scales = `
<section class="band" id="colours" aria-labelledby="colours-title">
  <div class="band-head">
    <h2 id="colours-title" class="display">Every colour follows.</h2>
    <p>Twelve steps in each of eight colour families, for light and for dark, worked out by the browser from the one colour you picked. Status colours keep their meaning and take your colour's character. Hover a step to see its name.</p>
  </div>
  <div class="scales" data-scales data-tips>
    ${FAMILIES.map(
      ([family, label]) => `<div class="scale-row">
      <span class="scale-name">${label}</span>
      <div class="scale-steps">${Array.from(
        { length: 12 },
        (_, i) =>
          `<span class="scale-step" data-tip="--cz-${family}-${i + 1}" style="--step: var(--cz-${family}-${i + 1})"></span>`,
      ).join('')}</div>
    </div>`,
    ).join('')}
  </div>
</section>`;

const PROMISES: readonly (readonly [string, string, string, string, string])[] = [
  ['soft', 'Text on soft fills', '4.5', '--cz-primary-11', '--cz-primary-3'],
  ['strong', 'Strong text', '7', '--cz-primary-12', '--cz-primary-2'],
  ['label', 'Labels on solid fills', '4.5', '--cz-on-primary', '--cz-primary-9'],
  ['line', 'Outlines and icons', '3', '--cz-primary-8', '--cz-page'],
];

const contrast = `
<section class="band" id="contrast" aria-labelledby="contrast-title">
  <div class="band-head">
    <h2 id="contrast-title" class="display">Readable, whatever you pick.</h2>
    <p>Crumza keeps every pairing readable as the colour changes. These are the live numbers for the colour on this page right now, measured in your browser.</p>
  </div>
  <div class="promises">
    ${PROMISES.map(
      ([
        key,
        label,
        floor,
        ink,
        ground,
      ]) => `<div class="promise" data-promise="${key}" data-ink="${ink}" data-ground="${ground}">
      <div class="promise-sample" style="color: var(${ink}); background: var(${ground})">Aa</div>
      <span class="promise-label">${label}</span>
      <span class="promise-value"><span class="promise-number">${floor}</span>:1</span>
      <span class="promise-floor">Never under ${floor}:1</span>
    </div>`,
    ).join('')}
  </div>
</section>`;

const film = `
<section class="band" id="cli" aria-labelledby="cli-title">
  <div class="band-head">
    <h2 id="cli-title" class="display">Copied in. Yours to change.</h2>
    <p>The crumza CLI writes each component into your project with what it needs, the way shadcn/ui does. There is no package to update around and no library between you and the code: open the file and change it, by hand or with an agent.</p>
  </div>
  <div class="film" data-film>
    <div class="film-term">
      <p class="film-line"><span class="film-prompt" aria-hidden="true">$</span> <span class="film-typed" data-typed="npx crumza add dialog">npx crumza add dialog</span><span class="film-caret" aria-hidden="true"></span></p>
      <p class="film-out" data-out>Added dialog: 14 files written.</p>
    </div>
    <div class="film-tree" aria-label="The files it writes">
      <p class="film-root">src/crumza</p>
      <ul class="film-files">
        ${FILM_FILES.map(
          ([dir, file], i) =>
            `<li class="film-file" style="--cz-index: ${i}" data-dir="${dir}">${icon('i-file')}<span><span class="film-dir">${dir}/</span>${file}</span></li>`,
        ).join('')}
      </ul>
    </div>
    <div class="film-foot">
      <p>Then open <code>components/dialog.tsx</code>: it is yours.</p>
      <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-size="sm" data-film-replay>${icon('i-replay')}Play again</button>
    </div>
  </div>
</section>`;

const lab = `
<section class="band" id="springs" aria-labelledby="springs-title">
  <div class="band-head">
    <h2 id="springs-title" class="display">Springs, not durations.</h2>
    <p>Every move in Crumza is a real spring. It keeps its speed when you change your mind halfway, so motion never restarts or jumps. Throw a plate, or drag it and let go.</p>
  </div>
  <div class="lab" data-lab>
    ${SPRINGS.map(
      ([name, text]) => `<div class="lab-row" data-spring="${name}">
      <p class="lab-text">${text}</p>
      <div class="lab-track"><button type="button" class="lab-plate" aria-label="Throw the ${name} spring"></button></div>
      <svg class="lab-graph" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true"><path class="lab-rest" d="M0 40H120"/><polyline class="lab-trace" points=""/></svg>
    </div>`,
    ).join('')}
  </div>
</section>`;

const tones = `
<section class="band tones-band" id="tones" aria-labelledby="tones-title">
  <div class="tones-pin">
    <div class="band-head">
      <h2 id="tones-title" class="display">No borders. No shadows.</h2>
      <p>Layers part by tone. The page, a card on it, a field in the card, a pressed control and an overlay are five steps of one colour, so the depth follows your brand too.</p>
    </div>
    <div class="tones" data-tones>
      ${TONES.map(
        ([key, label], i) =>
          `<div class="tone-plane" data-tone-plane="${key}" style="--i: ${i}"><span class="tone-label">${label}</span></div>`,
      ).join('')}
    </div>
  </div>
</section>`;

const wall = `
<section class="band" id="components" aria-labelledby="components-title">
  <div class="band-head">
    <h2 id="components-title" class="display">Forty-three components, live.</h2>
    <p>Everything here is the real thing, wired the way your project gets it. Change the corners, the mode or the colour and watch every one of them follow.</p>
  </div>
  <div class="wall-controls">
    <div class="cz-segmented" role="radiogroup" aria-label="Corners">
      <label><input type="radio" name="corners" value="rounded">Rounded</label>
      <label><input type="radio" name="corners" value="squircle" checked>Squircle</label>
      <label><input type="radio" name="corners" value="sharp">Sharp</label>
    </div>
  </div>
  <div class="wall">
    <div class="cz-card wall-tile" data-span="2">
      <p class="wall-name">Buttons</p>
      <div class="wall-row">
        <button type="button" class="cz-button" data-variant="solid" data-wall-save><span class="cz-button-label"><svg class="cz-button-done" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Save changes</span></span></button>
        <button type="button" class="cz-button" data-variant="soft">Preview</button>
        <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral">Cancel</button>
        <button type="button" class="cz-button" data-variant="soft" data-tone="danger">Delete</button>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Chips</p>
      <div class="wall-row">
        <button type="button" class="cz-chip" aria-pressed="true">${TICK}All</button>
        <button type="button" class="cz-chip" aria-pressed="false">${TICK}Open</button>
        <button type="button" class="cz-chip" aria-pressed="false">${TICK}Mine</button>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Switches and boxes</p>
      <div class="wall-column">
        <!-- biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its checked state -->
        <label class="cz-switch"><input type="checkbox" role="switch" checked>Live updates</label>
        <label class="cz-check"><span class="cz-box"><input type="checkbox" checked>${BOX}</span>Email me receipts</label>
        <label class="cz-check"><span class="cz-box"><input type="radio" name="wall-plan" checked><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="cz-dot" cx="12" cy="12" r="5.5"/></svg></span>Monthly</label>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Segmented and slider</p>
      <div class="wall-column">
        <div class="cz-segmented" role="radiogroup" aria-label="Period">
          <label><input type="radio" name="wall-period">Day</label>
          <label><input type="radio" name="wall-period" checked>Week</label>
          <label><input type="radio" name="wall-period">Month</label>
        </div>
        <span class="cz-slider-wrap"><input class="cz-slider" type="range" min="0" max="100" value="60" aria-label="Volume"><output class="cz-slider-bubble">60</output></span>
      </div>
    </div>
    <div class="cz-card wall-tile" data-span="2">
      <p class="wall-name">Tabs</p>
      <div class="cz-tabs-list" role="tablist" aria-label="Project">
        <button type="button" class="cz-tab" role="tab" id="wall-tab-1" aria-controls="wall-panel-1" aria-selected="true">Overview</button>
        <button type="button" class="cz-tab" role="tab" id="wall-tab-2" aria-controls="wall-panel-2" aria-selected="false" tabindex="-1">Activity</button>
        <button type="button" class="cz-tab" role="tab" id="wall-tab-3" aria-controls="wall-panel-3" aria-selected="false" tabindex="-1">Members</button>
      </div>
      <div class="cz-tabs-panel" role="tabpanel" id="wall-panel-1" aria-labelledby="wall-tab-1"><p>Twelve open tasks, three due this week.</p></div>
      <div class="cz-tabs-panel" role="tabpanel" id="wall-panel-2" aria-labelledby="wall-tab-2" hidden><p>Asha moved two tasks to done an hour ago.</p></div>
      <div class="cz-tabs-panel" role="tabpanel" id="wall-panel-3" aria-labelledby="wall-tab-3" hidden><p>Five members, two of them guests.</p></div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Fields</p>
      <div class="cz-field">
        <label class="cz-field-label" for="wall-email">Email</label>
        <input class="cz-input" id="wall-email" type="email" placeholder="you@example.com">
      </div>
      <div class="cz-field">
        <label class="cz-field-label" for="wall-seats">Seats</label>
        <div class="cz-number">
          <button class="cz-number-step" type="button" data-step="down" tabindex="-1" aria-label="Fewer seats">${icon('i-minus')}</button>
          <input id="wall-seats" type="number" inputmode="numeric" min="1" max="20" step="1" value="3">
          <button class="cz-number-step" type="button" data-step="up" tabindex="-1" aria-label="More seats">${icon('i-plus')}</button>
        </div>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">One-time code</p>
      <div class="cz-code">
        <input inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code">
        ${'<span class="cz-code-cell" aria-hidden="true"></span>'.repeat(6)}
      </div>
      <p class="wall-hint">Type any six digits.</p>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Badges and people</p>
      <div class="wall-row">
        <span class="cz-badge">New</span>
        <span class="cz-badge" data-tone="success">Paid</span>
        <span class="cz-badge" data-tone="warning">Due soon</span>
        <span class="cz-badge" data-tone="danger" data-variant="solid">Overdue</span>
      </div>
      <div class="cz-avatar-group" data-tips>
        <span class="cz-avatar" role="img" aria-label="Asha Rao" data-tip="Asha Rao" style="--cz-index: 0">AR</span>
        <span class="cz-avatar" data-tone="info" role="img" aria-label="Mira Kale" data-tip="Mira Kale" style="--cz-index: 1">MK</span>
        <span class="cz-avatar" data-tone="warning" role="img" aria-label="Jon Silva" data-tip="Jon Silva" style="--cz-index: 2">JS</span>
        <span class="cz-avatar" data-tone="success" role="img" aria-label="Dev Iyer" data-tip="Dev Iyer" style="--cz-index: 3">DI</span>
        <span class="cz-avatar" data-tone="neutral" role="img" aria-label="4 more" data-tip="4 more" style="--cz-index: 4">+4</span>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Progress</p>
      <div class="cz-progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Upload" style="--cz-value: 0.64" data-wall-progress><i></i></div>
      <div class="cz-progress" role="progressbar" aria-label="Loading" data-indeterminate><i></i></div>
      <div class="wall-row"><svg class="cz-spinner" viewBox="0 0 24 24" role="status" aria-label="Loading"><circle cx="12" cy="12" r="9"/></svg><span class="cz-kbd" data-key="Meta">⌘</span><span class="cz-kbd" data-key="k">K</span></div>
    </div>
    <div class="cz-card wall-tile" data-span="2">
      <p class="wall-name">Overlays</p>
      <div class="wall-row">
        <button type="button" class="cz-button" data-variant="soft" data-wall-toast>${icon('i-bell')}Show a toast</button>
        <button type="button" class="cz-button" data-variant="soft" commandfor="wall-dialog" command="show-modal">Open a dialog</button>
        <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="wall-menu">Actions<svg class="cz-icon cz-chevron" aria-hidden="true"><use href="#i-chevron"/></svg></button>
      </div>
      <div class="cz-popover cz-menu" id="wall-menu" popover role="menu" aria-label="Actions">
        <button type="button" class="cz-menu-item" role="menuitem">${icon('i-edit')}Rename</button>
        <button type="button" class="cz-menu-item" role="menuitem">${icon('i-copy')}Duplicate<span class="cz-menu-hint">⌘D</span></button>
        <button type="button" class="cz-menu-item" role="menuitem">${icon('i-share')}Share</button>
        <div class="cz-menu-gap" role="none"></div>
        <button type="button" class="cz-menu-item" role="menuitem" data-tone="danger">${icon('i-trash')}Delete</button>
      </div>
      <dialog class="cz-dialog" id="wall-dialog" aria-labelledby="wall-dialog-title">
        <form method="dialog" class="cz-dialog-body">
          <h3 id="wall-dialog-title" data-stagger>It grew out of its button.</h3>
          <p data-stagger>Close it and it shrinks back into it. The motion lives in two functions you own.</p>
          <div class="cz-dialog-actions" data-stagger><button type="submit" class="cz-button" data-variant="solid" value="done" autofocus>Close</button></div>
        </form>
      </dialog>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Accordion</p>
      <div class="cz-accordion" data-exclusive>
        <details open>
          <summary>Can I change the components?</summary>
          <div class="cz-accordion-panel"><div class="cz-accordion-body">They are your files. Change anything.</div></div>
        </details>
        <details>
          <summary>Do I need Tailwind?</summary>
          <div class="cz-accordion-panel"><div class="cz-accordion-body">No. It works with Tailwind 4, or with none.</div></div>
        </details>
      </div>
    </div>
    <div class="cz-card wall-tile">
      <p class="wall-name">Pagination</p>
      <nav class="cz-pagination" aria-label="Pages">
        <button type="button" class="cz-page" data-step="prev" aria-label="Previous page">${icon('i-chevron-left')}</button>
        <button type="button" class="cz-page" data-page="1">1</button>
        <button type="button" class="cz-page" data-page="2" aria-current="page">2</button>
        <button type="button" class="cz-page" data-page="3">3</button>
        <button type="button" class="cz-page" data-page="4">4</button>
        <button type="button" class="cz-page" data-step="next" aria-label="Next page">${icon('i-chevron-right')}</button>
      </nav>
    </div>
  </div>
</section>`;

const COMPARE_ROWS: readonly (readonly [string, string, string])[] = [
  ['How you get it', 'A CLI copies each component into your project', 'A CLI copies each component into your project'],
  ['Frameworks', 'React, and plain HTML with a small behaviour per component', 'React'],
  ['Styling', 'Plain CSS in layers; Tailwind 4 optional', 'Tailwind CSS'],
  ['Behaviour', 'Its own, written for each component', 'Radix UI, Base UI or React Aria'],
  ['Your brand', 'One colour, every scale worked out live', 'A set of colour variables you write'],
  ['Motion', 'Real springs throughout', 'CSS keyframes'],
  ['Maturity', 'Alpha', 'Mature, with a large community'],
];

export const compareTable = `<table class="cz-table compare-table">
  <thead><tr><th scope="col"></th><th scope="col">Crumza</th><th scope="col">shadcn/ui</th></tr></thead>
  <tbody>
    ${COMPARE_ROWS.map(([row, crumza, shadcn]) => `<tr><th scope="row">${row}</th><td>${crumza}</td><td>${shadcn}</td></tr>`).join('\n    ')}
  </tbody>
</table>`;

const compare = `
<section class="band" id="compare" aria-labelledby="compare-title">
  <div class="band-head">
    <h2 id="compare-title" class="display">Crumza and shadcn/ui.</h2>
    <p>Both copy components into your project instead of shipping a library. Here is where they part.</p>
  </div>
  ${compareTable}
  <p class="band-more"><a class="cz-link" href="/compare/shadcn-ui/">Read the full comparison</a></p>
</section>`;

const start = `
<section class="band" id="start" aria-labelledby="start-title">
  <div class="band-head">
    <h2 id="start-title" class="display">Start in a minute.</h2>
    <p>Crumza works in any project with Node 22 or later. Three steps, and the code is yours.</p>
  </div>
  <ol class="steps">
    <li class="step"><span class="step-number">1</span><p>Set up the core and your brand with ${copy('npx crumza init')}.</p></li>
    <li class="step"><span class="step-number">2</span><p>Add components with ${copy('npx crumza add button dialog tabs')}.</p></li>
    <li class="step"><span class="step-number">3</span><p>Set your colour in <code>theme.css</code> and watch every component follow.</p></li>
  </ol>
</section>`;

export const home: string = [hero, scales, contrast, film, lab, tones, wall, compare, start].join('\n');
