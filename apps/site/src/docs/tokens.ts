/**
 * The core item's reference, written from its stylesheets at build time: density, type, corners, colour roles, tone,
 * motion and the utility classes, each value read from the CSS so the reference cannot drift from it.
 */
import { kit } from './kit.ts';

/** One custom property as a stylesheet sets it, with where it sits and the comment over it, if any. */
interface Declaration {
  readonly name: string;
  readonly value: string;
  /** The selector of the rule that sets it. */
  readonly selector: string;
  /** The at-rules around that rule, `@layer` left out: `@media (pointer: coarse)`. */
  readonly at: readonly string[];
  /** The comment right above it, when one is. */
  readonly comment: string;
}

/** Every custom property a stylesheet sets, in order. */
export function declarations(css: string): Declaration[] {
  const out: Declaration[] = [];
  const stack: string[] = [];
  let start = 0;
  let comment = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      comment = css
        .slice(i + 2, end)
        .replace(/^\s*\*\s?/gm, '')
        .replace(/\s+/g, ' ')
        .trim();
      i = end + 1;
      start = i + 1;
      continue;
    }
    if (c === '{') {
      stack.push(css.slice(start, i).trim());
      start = i + 1;
    } else if (c === '}' || c === ';') {
      const text = css.slice(start, i).trim();
      const match = /^(--[\w-]+)\s*:\s*([\s\S]*)$/.exec(text);
      if (match) {
        const rules = stack.filter((prelude) => !prelude.startsWith('@layer'));
        out.push({
          name: match[1] as string,
          value: (match[2] as string).replace(/\s+/g, ' ').trim(),
          selector: rules.filter((prelude) => !prelude.startsWith('@')).at(-1) ?? '',
          at: rules.filter((prelude) => prelude.startsWith('@')),
          comment,
        });
        comment = '';
      }
      if (c === '}') {
        stack.pop();
        comment = '';
      }
      start = i + 1;
    }
  }
  return out;
}

const read = (path: string): Declaration[] => declarations(kit().source(path));
const code = (text: string): string => `\`${text}\``;
const row = (cells: readonly string[]): string => `| ${cells.map((each) => each.replace(/\|/g, '\\|')).join(' | ')} |`;
const table = (head: readonly string[], rows: readonly (readonly string[])[]): string =>
  [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');

/** The value a rule whose selector passes `test`, outside any at-rule, gives `name`. */
function valueIn(list: readonly Declaration[], name: string, test: (selector: string) => boolean): string | undefined {
  return list.find((each) => each.name === name && each.at.length === 0 && test(each.selector))?.value;
}

const ROLE_WORDS: Readonly<Record<string, string>> = {
  '--cz-page': 'The page.',
  '--cz-ink': 'Strong text.',
  '--cz-ink-2': 'Secondary text.',
  '--cz-ink-3': 'Quiet text, such as a hint.',
  '--cz-fill-1': 'A surface a step off the page: cards, wells.',
  '--cz-fill-2': 'A surface two steps off the page.',
  '--cz-fill-3': 'A hovered surface.',
  '--cz-fill-4': 'A pressed surface.',
  '--cz-wash': 'A see-through tint for hovers and selections on any surface.',
  '--cz-wash-2': 'A stronger see-through tint.',
  '--cz-field': 'The fill of inputs, a step deeper than the surface they sit on.',
  '--cz-field-hover': 'A field under the pointer.',
  '--cz-field-focus': 'A field being typed in.',
  '--cz-overlay': 'Menus and popovers: an opaque tint, never a shadow.',
  '--cz-list': "A list that grows out of a field, such as a select's: the open field's colour, a step quieter.",
  '--cz-list-plate': 'The plate on the active row of such a list.',
  '--cz-dialog': 'A dialog or sheet.',
  '--cz-scrim': 'The dimmed page behind a modal.',
  '--cz-invert': 'An inverted surface, such as a tooltip.',
  '--cz-on-invert': 'Text on the inverted surface.',
  '--cz-selection': 'Selected text.',
  '--cz-placeholder': 'Placeholder text in a field.',
};

const TONE_WORDS: Readonly<Record<string, string>> = {
  '--cz-tone-soft': 'The soft fill, for soft buttons and badges.',
  '--cz-tone-soft-hover': 'The soft fill under the pointer.',
  '--cz-tone-9': 'The solid fill.',
  '--cz-tone-10': 'The solid fill under the pointer.',
  '--cz-tone-11': 'Text and icons in the tone on a soft fill or the page.',
  '--cz-on-tone': 'The label on the solid fill.',
};

const MOTION_WORDS: Readonly<Record<string, string>> = {
  '--cz-snappy': 'Quick, with no overshoot.',
  '--cz-smooth': 'Slower, with no overshoot: panels, layout and height changes.',
  '--cz-lively': 'Overshoots a little. For small things only.',
  '--cz-pop': 'Overshoots more, for a dot or a badge arriving.',
};

/** The utility classes the core ships, each with when to reach for it. */
const UTILITY_WORDS: Readonly<Record<string, string>> = {
  'cz-sr':
    'Text for screen readers only, hidden on screen: a label for an icon, or the words a visual state shows without text.',
  'cz-icon':
    'A 16 px line icon in the text colour, for any 24 by 24 stroke SVG (Lucide fits). Give its control a label; the icon stays `aria-hidden="true"`.',
  'cz-glide':
    'The plate `glide()` from `lib/motion` makes and moves; style it, never create it yourself. Add `cz-glide-over` to draw it above striped rows or tinted cards.',
  'cz-tip': 'The tooltip `tooltips()` from `lib/motion` makes; never create it yourself.',
  'cz-roll': 'A number that rolls to its next value; `roll()` from `lib/motion` adds it.',
};

/** The `data-*` attributes the core reads on any element. */
const ATTRIBUTES: readonly (readonly [string, string])[] = [
  [
    'data-cz-density="desktop | comfortable"',
    'Desktop (the default) or comfortable sizes for the element and everything in it. Touch screens get comfortable unless a page sets desktop.',
  ],
  [
    'data-cz-corners="rounded | squircle | sharp"',
    'The corner style, rounded by default. `setCorners()` from `lib/theme` sets it on the page and remembers it.',
  ],
  [
    'data-mode="light | dark"',
    "Light or dark mode for the element and everything in it; the system's when absent. `setMode()` from `lib/theme` sets it on the page and remembers it.",
  ],
  [
    'data-motion="reduce"',
    'Less motion for the element and everything in it, as the system setting gives: fades stay, travel and overshoot go.',
  ],
  ['data-tone="primary | neutral | danger | warning | success | info"', 'Which colour components inside take.'],
  [
    'data-cz-theme',
    'Starts a brand scope in a stylesheet: set `--cz-brand-*` on the element in a rule, and the roles are worked out there. An inline `style` with a `--cz-brand-*` variable does the same.',
  ],
  ['dir="rtl"', 'Right to left: movements with a side mirror through `--cz-dir`.'],
];

/** The core's docs: what it holds and every token, read from its stylesheets. */
export function coreMarkdown(): string {
  const { items } = kit();
  const core = items.get('core');
  const tokens = read('core/tokens.css');
  const roles = read('core/roles.css');
  const springs = read('core/springs.css');
  const desktop = (selector: string): boolean => selector.includes('[data-cz-density="desktop"]');
  const comfortable = (selector: string): boolean => selector === '[data-cz-density="comfortable"]';
  const density = [
    ...new Set(tokens.filter((each) => comfortable(each.selector) && each.name !== '--cz-dk').map((each) => each.name)),
  ];
  const root = (selector: string): boolean => selector.split(',').some((part) => part.trim() === ':root');
  const corners = ['rounded', 'squircle', 'sharp'] as const;
  const cornerTokens = [
    ...new Set(tokens.filter((each) => each.selector === '[data-cz-corners="sharp"]' && each.name !== '--cz-shape')),
  ].map((each) => each.name);
  const radii = [...new Set(tokens.filter((each) => each.name.startsWith('--cz-radius-')).map((each) => each.name))];
  const roleList = roles.filter((each) => each.selector.startsWith(':where(:root') && !each.name.includes('tone'));
  const toneList = roles.filter((each) => each.selector.includes('[data-tone="primary"]'));
  const tones = [
    ...new Set(
      [
        ...kit()
          .source('core/roles.css')
          .matchAll(/\[data-tone="(\w+)"\]/g),
      ].map((m) => m[1] ?? ''),
    ),
  ];
  const springList = springs.filter((each) => !each.name.endsWith('-ease'));
  const motionTokens = tokens.filter(
    (each) =>
      each.at.length === 0 &&
      root(each.selector) &&
      /^--cz-(hover|exit|ease|ease-in|press|press-in|lift|travel|shift|layout|dir)$/.test(each.name),
  );
  const fonts = tokens.filter((each) => /^--cz-(font|mono|font-display)$/.test(each.name));
  const display = tokens.filter((each) => /^--cz-(display|leading-display|w-display|w-text|w-label)$/.test(each.name));
  const base = kit().source('core/base.css') + kit().source('core/motion.css');
  const utilities = [...new Set([...base.matchAll(/^\s*\.(cz-[a-z-]+)\s*\{/gm)].map((m) => m[1] as string))];

  return [
    '# Core',
    core?.description ?? '',
    '```sh\nnpx crumza add core\n```',
    'Every component needs it, so `add` brings it with the first one. Link `crumza.css` from your Crumza folder once: it imports the core and every component you add, and the CLI keeps it up to date. Write sizes, colours and timings from these tokens, so a page follows density, brand, mode and reduced motion.',
    '## Density',
    'Crumza is made for desktop apps first. Desktop density is the default: 13 px text and 24, 28 and 32 px controls. Comfortable is the web\'s 14 px text and 28, 32 and 40 px controls, and what touch screens get unless a page asks otherwise. Set `data-cz-density="comfortable"` or `"desktop"` on any element; everything inside follows.',
    table(
      ['Token', 'Desktop (default)', 'Comfortable and touch'],
      density.map((name) => [
        code(name),
        valueIn(tokens, name, desktop) ?? '',
        valueIn(tokens, name, comfortable) ?? '',
      ]),
    ),
    `\`--cz-h-sm\`, \`--cz-h-md\` and \`--cz-h-lg\` are the heights of small, medium and large controls. \`--cz-field-text\` is what people type into a field: the density's text, and ${tokens.find((each) => each.name === '--cz-field-text' && each.at.length > 0)?.value ?? '16px'} on touch screens, where Safari on iPhone zooms into any smaller field. \`--cz-touch-row\` is the least height of a tapped row in a stack: ${tokens.find((each) => each.name === '--cz-touch-row' && each.at.length > 0)?.value ?? '44px'} on touch screens, nothing elsewhere.`,
    '## Type',
    'Three sizes in all: text, small, and one display size for a number or a headline that leads a page. Every weight is 400, labels and headings too. Sentence case, no capitals, no letter spacing.',
    table(
      ['Token', 'Value'],
      [...display, ...fonts].map((each) => [code(each.name), code(each.value)]),
    ),
    '## Corners',
    'Corners follow height. Set `data-cz-corners` on any element. Components read `--cz-radius-xs` to `--cz-radius-xl`, which follow density: at desktop density each step from `md` up takes the corner of the step below.',
    table(
      ['Token', ...corners.map((each) => (each === 'rounded' ? 'rounded (default)' : each))],
      cornerTokens.map((name) => [
        code(name),
        ...corners.map(
          (each) => valueIn(tokens, name, (selector) => selector.includes(`[data-cz-corners="${each}"]`)) ?? '',
        ),
      ]),
    ),
    `Radii to use: ${radii.map(code).join(', ')}.`,
    '## Colour roles',
    'Roles are worked out from the brand in the browser, in light and dark mode. No borders and no shadows: layers separate by tone. Use roles for your own parts, never the `--cz-brand-*` inputs. Every scale also has twelve steps, `--cz-<scale>-1` to `--cz-<scale>-12` (primary, secondary, accent, neutral, danger, warning, success, info), and `--cz-on-<scale>` for the label on steps 9 and 10. See `npx crumza view guide-theming`.',
    table(
      ['Token', 'What it is'],
      roleList
        .filter((each) => !each.name.startsWith('--cz-wash-ink'))
        .map((each) => [code(each.name), ROLE_WORDS[each.name] ?? each.comment]),
    ),
    '## Tone',
    `Components take their colour from a tone: ${tones.map(code).join(', ')}, with \`data-tone\` on the element or around it (\`tone\` in React). Primary is the default. Your own parts read the tone tokens to follow it:`,
    table(
      ['Token', 'What it is'],
      toneList.map((each) => [code(each.name), TONE_WORDS[each.name] ?? each.comment]),
    ),
    '## Motion',
    'Springs are baked into CSS `linear()` easings; the duration is the time to settle. Use them as a transition\'s timing: `transition: transform var(--cz-snappy)`. Each has an `-ease` twin with the easing alone. Reduced motion, from the system or `data-motion="reduce"`, swaps them for short fades and sets `--cz-travel` to 0.',
    table(
      ['Token', 'Settles in', 'For'],
      springList.map((each) => [code(each.name), /^\S+/.exec(each.value)?.[0] ?? '', MOTION_WORDS[each.name] ?? '']),
    ),
    table(
      ['Token', 'Value'],
      motionTokens.map((each) => [code(each.name), code(each.value)]),
    ),
    'Multiply every distance and size change by `--cz-travel`, so reduced motion drops it. `--cz-dir` is 1 left to right and -1 right to left, for movements with a side.',
    '## Attributes',
    table(
      ['Attribute', 'What it does'],
      ATTRIBUTES.map(([name, what]) => [code(name), what]),
    ),
    '## Utility classes',
    table(
      ['Class', 'When to use it'],
      utilities.filter((name) => UTILITY_WORDS[name]).map((name) => [code(`.${name}`), UTILITY_WORDS[name] as string]),
    ),
  ]
    .filter(Boolean)
    .join('\n\n');
}
