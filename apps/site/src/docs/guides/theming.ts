import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

/** The looks the live demo offers, as the site's bar does. */
const LOOKS: readonly (readonly [string, string])[] = [
  ['Plain', 'plain'],
  ['Ocean', '#2a78d6'],
  ['Coral', '#ff7b50'],
  ['Grape', '#7c3aed'],
  ['Lime', '#84cc16'],
  ['Sage', '#66736c'],
];

const PLAIN_VARIABLES = `
  --cz-brand-primary: #171717;
  --cz-brand-paper: #ffffff;
  --cz-brand-ink: #0a0a0a;
  --cz-brand-primary-dark: #fafafa;
  --cz-brand-paper-dark: #0a0a0a;
  --cz-brand-ink-dark: #fafafa;
  --cz-brand-danger: #dc2626;`;
const PLAIN_THEME = `:root {${PLAIN_VARIABLES}
}`;

// A small interface, branded on its own, with the look's line of CSS under it.
const demo = `<div class="docs-brand" data-brand-demo>
  <div class="docs-brand-picks choice-strip" role="toolbar" aria-label="Brand colour">
    ${LOOKS.map(
      ([name, value], i) =>
        `<button type="button" class="docs-brand-pick" aria-pressed="${i === 0}" value="${value}" data-brand-pick="${value}"><span class="docs-brand-swatch" style="--swatch: ${value === 'plain' ? '#171717' : value}" aria-hidden="true"></span>${name}</button>`,
    ).join('')}
  </div>
  <div class="docs-brand-stage" data-brand-stage style="${PLAIN_VARIABLES.trim()}">
    <div class="docs-brand-card">
      <div class="docs-brand-row"><span class="cz-avatar">AR</span><span class="docs-brand-who"><span>Asha Rao</span><span class="docs-brand-muted">Design lead</span></span><span class="cz-badge">Pro</span></div>
      <div class="cz-field"><label class="cz-field-label" for="theming-workspace">Workspace</label><input class="cz-input" id="theming-workspace" value="Harbor"></div>
      <div class="docs-brand-row">
        <div class="cz-segmented" role="radiogroup" aria-label="Billing"><label><input type="radio" name="theming-billing">Monthly</label><label><input type="radio" name="theming-billing" checked>Yearly</label></div>
        <!-- biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its checked state -->
        <label class="cz-switch"><input type="checkbox" role="switch" checked aria-label="Renew"></label>
      </div>
      <div class="cz-progress" role="progressbar" aria-label="Seats used" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" style="--cz-value: 0.68"><i></i></div>
      <div class="docs-brand-row docs-brand-actions"><button type="button" class="cz-button" data-variant="soft" data-tone="neutral">Cancel</button><button type="button" class="cz-button" data-variant="solid">Save changes</button></div>
    </div>
  </div>
  <div data-brand-code>${code(PLAIN_THEME, 'css', 'theme.css')}</div>
</div>`;

const BRAND_VARIABLES: readonly (readonly [string, string])[] = [
  ['--cz-brand-primary', 'The brand colour. Without a paper and an ink, the greys take its hue.'],
  ['--cz-brand-secondary, --cz-brand-accent', 'More brand colours. Without them, the greys and the primary.'],
  ['--cz-brand-danger, -warning, -success, -info', 'Status colours.'],
  ['--cz-brand-paper, --cz-brand-ink', "The brand's own page and text colours."],
  ['--cz-brand-<name>-dark', 'Any of the above for dark mode. Without it, a light tone of the colour.'],
];

const ROLES: readonly (readonly [string, string])[] = [
  ['--cz-page', 'The page.'],
  ['--cz-ink, --cz-ink-2, --cz-ink-3', 'Text: strong, secondary, quiet.'],
  ['--cz-fill-1 to --cz-fill-4', 'Surfaces, each a step more ink in the paper: cards, wells, hovers, pressed.'],
  ['--cz-wash, --cz-wash-2', 'A see-through tint, for hovers and selections on any surface.'],
  ['--cz-field', 'The fill of inputs, a step deeper than the surface they sit on.'],
  ['--cz-overlay', 'Menus and popovers: an opaque tint, never a shadow.'],
  [
    '--cz-<scale>-1 to -12',
    'Every step of every scale: primary, secondary, accent, neutral, danger, warning, success, info.',
  ],
  ['--cz-on-<scale>', 'The label colour on steps 9 and 10 of that scale.'],
];

const table = (head: readonly [string, string], rows: readonly (readonly [string, string])[]): string =>
  `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">${head[0]}</th><th scope="col">${head[1]}</th></tr></thead>
  <tbody>
    ${rows.map(([name, what]) => `<tr><td class="docs-prop">${names(name)}</td><td>${what}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;

export const theming: Guide = {
  slug: 'theming',
  title: 'Theming',
  summary:
    'Your brand is a few CSS variables. Leave Crumza plain, black and white, or set one colour: every scale follows, live, in light and dark mode, each kept readable.',
  sections: [
    {
      title: 'One line',
      body: `<p>Set <code>--cz-brand-primary</code> in <code>theme.css</code> and the browser works out every colour from it: pages, fills, lines, text, and the labels on solid fills. Change the value and the page follows, with no build step. Try it:</p>
${demo}`,
    },
    {
      title: 'The plain look',
      body: `<p><code>npx crumza init --brand plain</code> writes black and white: black fills on a white page, and white fills on a near-black page in dark mode, with a clear red for danger. The paper and the ink are set too, so the greys stay true greys rather than taking a hue.</p>
${code(PLAIN_THEME, 'css', 'theme.css')}
<p>To take a colour later, replace the first six lines with one <code>--cz-brand-primary</code>.</p>`,
    },
    {
      title: 'Brand variables',
      body: `<p>Only the primary is needed. Set any other to fit a brand guideline.</p>
${table(['Variable', 'What it sets'], BRAND_VARIABLES)}`,
    },
    {
      title: 'Scales and roles',
      body: `<p>From those inputs, every colour gets a scale of twelve steps for each mode, and the page gets its roles. Components read the roles and scales, never your inputs, so a brand change reaches all of them.</p>
${table(['Token', 'What it is'], ROLES)}
<p>Each scale keeps four promises: text reads at 4.5:1 on every soft background, strong text at 7:1, outlines at 3:1, and labels at 4.5:1 on their fill. Where a guideline's colour would break one, the step is moved just enough to keep it.</p>`,
    },
    {
      title: 'Brand one part of a page',
      body: `<p>The variables work on any element, not only <code>:root</code>. Every role and scale is worked out again from there down, so one part of a page can carry another brand:</p>
${code('<section style="--cz-brand-primary: #e5484d">\n  <button type="button" class="cz-button" data-variant="solid">Upgrade</button>\n</section>', 'html')}
<p>In a stylesheet, add <code>data-cz-theme</code> to the element so the roles are worked out there:</p>
${code('[data-cz-theme="sale"] {\n  --cz-brand-primary: #e5484d;\n}', 'css')}`,
    },
    {
      title: 'Tones',
      body: `<p>Components take their colour from a tone: <code>primary</code> by default, or <code>neutral</code>, <code>danger</code>, <code>success</code>, <code>warning</code> and <code>info</code>, with the <code>tone</code> prop in React or <code>data-tone</code> in HTML.</p>
${code('<button type="button" class="cz-button" data-variant="soft" data-tone="danger">Remove</button>\n<span class="cz-badge" data-tone="success">Paid</span>', 'html')}`,
    },
    {
      title: 'Corners',
      body: `<p>Corners are <code>squircle</code>, <code>rounded</code> or <code>sharp</code>, set with <code>data-cz-corners</code> on <code>&lt;html&gt;</code> or on any element. <code>setCorners()</code> from <code>lib/theme</code> (<code>npx crumza add theme</code>) switches them for the page and remembers the choice; every radius morphs to its new size.</p>
${code('<html data-cz-corners="squircle">', 'html')}
${note('<p>Squircles use <code>corner-shape</code>, which only some browsers draw yet. The others show rounded corners of the same size.</p>')}`,
    },
    {
      title: 'Density',
      body: `<p>Crumza is made for desktop apps first, so its default density is desktop: 13 px text, 11 px small text, and controls 24, 28 and 32 px tall. Comfortable is the web's: 14 and 12 px text and 28, 32 and 40 px controls. Touch screens get comfortable unless the page asks for desktop. Set <code>data-cz-density</code> on <code>&lt;html&gt;</code> or on any element, and everything inside follows; a size prop such as a button's <code>size</code> picks one of the three heights of the density around it.</p>
${code('<html data-cz-density="comfortable">\n\n<aside data-cz-density="desktop">...</aside>', 'html')}
<p>Write your own sizes from the tokens so they follow density too: <code>--cz-text</code>, <code>--cz-small</code>, <code>--cz-h-sm</code>, <code>--cz-h-md</code>, <code>--cz-h-lg</code> and the rest. <code>npx crumza view core</code> lists every token with its value in each density.</p>`,
    },
    {
      title: 'Type',
      body: `<p>Three sizes in all: the density's text and small text, and one 20 px display size for a number or a headline that leads a page. Text, headings and labels all use regular weight (400). Set the faces in <code>theme.css</code> with <code>--cz-font</code>, <code>--cz-font-display</code> and <code>--cz-mono</code>.</p>`,
    },
    {
      title: 'The recipe in script',
      body: `<p>The same recipe runs as a script, for checking a guideline, for a canvas or a chart, or for anything that is not a web page. Add it with <code>npx crumza add brand</code>:</p>
${code("import { defineBrand } from './crumza/lib/brand';\n\nconst brand = defineBrand({ primary: '#2a78d6' });\nbrand.colors.primary.light[8]; // the fill, step 9, in light mode\nbrand.colors.primary.on.dark; // the label on it in dark mode\nbrand.warnings; // where the guideline was bent to keep a promise", 'tsx')}`,
    },
  ],
};
