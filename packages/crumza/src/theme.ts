/** Crumza's own primary, the sage green the whole default look comes from. */
export const DEFAULT_PRIMARY = '#66736c';

/** Plain black and white: black fills on a white page, and white fills on a near-black page in dark mode. */
export const PLAIN = {
  primary: '#171717',
  paper: '#ffffff',
  ink: '#0a0a0a',
  'primary-dark': '#fafafa',
  'paper-dark': '#0a0a0a',
  'ink-dark': '#fafafa',
} as const;

/** A clear red for the plain look's danger, beside the default green, amber and blue; it suits any brand. */
export const PLAIN_DANGER = '#dc2626';

/** The variables a brand sets: the primary alone for a colour; for the plain look, six and a clear red. */
const brandLines = (brand: string): string[] =>
  brand === 'plain'
    ? [
        '  /* Plain black and white. Replace these six lines with one --cz-brand-primary to take a colour. */',
        ...Object.entries(PLAIN).map(([name, value]) => `  --cz-brand-${name}: ${value};`),
        `  --cz-brand-danger: ${PLAIN_DANGER};`,
      ]
    : [`  --cz-brand-primary: ${brand};`];

/**
 * The project's brand file, written once by init and never again: from then on it is the project's own. `brand` is a
 * hex colour, or `plain` for black and white.
 */
export function themeCss(brand: string = DEFAULT_PRIMARY): string {
  const plain = brand === 'plain';
  const options = [
    ['secondary', ''],
    ['accent', ''],
    ...(plain ? [] : [['danger', '']]),
    ['warning', ''],
    ['success', ''],
    ['info', ''],
    ...(plain
      ? []
      : [
          ['paper', '  the page'],
          ['ink', '  the text'],
          ['primary-dark', ''],
        ]),
  ].map(([name, note]) => `  /* --cz-brand-${name}: ;${note} */`);
  return `/*
 * Your brand. Set one colour and every colour follows, live, in light and dark mode, each kept readable:
 * pages, fills, lines, text and the labels on solid fills. Change a value and the page follows.
 *
 * Only the primary is needed. Uncomment any other to set it; a colour just for dark mode goes in its -dark twin.
 * Brand one part of a page by setting these on that element instead of :root.
 *
 * Corners: data-cz-corners="rounded", "squircle" or "sharp" on <html> or any element.
 * Mode: data-mode="light" or "dark" on <html> or any element; without it, the system's.
 */
:root {
${[...brandLines(brand), ...options].join('\n')}
  /* --cz-font: "Inter", ui-sans-serif, system-ui, sans-serif; */
  /* --cz-font-display: ; */
  /* --cz-mono: ui-monospace, monospace; */
}
`;
}

// The colour scales Tailwind gets: each by its fill (step 9) under its bare name, every step by number, and the text
// that reads on the fill.
const SCALES = ['primary', 'secondary', 'accent', 'neutral', 'danger', 'warning', 'success', 'info'] as const;
const ROLES = ['page', 'ink', 'ink-2', 'ink-3', 'fill-1', 'fill-2', 'fill-3', 'fill-4', 'wash', 'wash-2', 'field'];

/**
 * Crumza's tokens as Tailwind 4 theme values, so utilities speak the brand: `bg-primary`, `text-ink-2`,
 * `bg-fill-1`, `rounded-lg`. Written once by init in a Tailwind project, then the project's own. `inline` makes each
 * utility read the live variable, so a brand set on one element, and dark mode, carry through.
 */
export function tailwindCss(): string {
  const lines = [
    ...ROLES.map((role) => `  --color-${role}: var(--cz-${role});`),
    '',
    ...SCALES.flatMap((scale) => [
      `  --color-${scale}: var(--cz-${scale}-9);`,
      `  --color-on-${scale}: var(--cz-on-${scale});`,
      ...Array.from({ length: 12 }, (_, i) => `  --color-${scale}-${i + 1}: var(--cz-${scale}-${i + 1});`),
      '',
    ]),
    ...['xs', 'sm', 'md', 'lg', 'xl'].map((size) => `  --radius-${size}: var(--cz-radius-${size});`),
    '',
    '  --font-sans: var(--cz-font);',
    '  --font-mono: var(--cz-mono);',
  ];
  return `/*
 * Crumza in Tailwind: your brand as Tailwind colours, corners and fonts. Use bg-primary and text-on-primary for a
 * filled part, bg-page, bg-fill-1 to bg-fill-4 and text-ink to text-ink-3 for surfaces and text, and any scale by step,
 * like bg-primary-3. Type sizes stay Tailwind's: Crumza's own are var(--cz-text) and var(--cz-small), 13 and 11 px on
 * desktop and 14 and 12 px with data-cz-density="comfortable". Written once by crumza init; yours to change.
 */
@theme inline {
${lines.join('\n').trimEnd()}
}
`;
}
