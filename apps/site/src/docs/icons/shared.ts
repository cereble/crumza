/**
 * What every animated icon shares, written once for the icon pages and for the Markdown that `npx crumza view icon`
 * and llms-full.txt carry. HTML allowed, as in the rest of the docs data.
 */
import type { IconDoc, Prop } from '../types.ts';

/** The group whose icons draw other companies' marks. */
export const BRAND_GROUP = 'Brands and social';

/** What the docs of every brand icon say about the mark it draws. */
export const BRAND_NOTE =
  "This name and mark belong to their owner, and Crumza is not affiliated with them. The icon is a simplified drawing for pointing to the product, such as a link to a profile there or a button that signs in with it. Follow the owner's brand rules, and do not use it in a way that suggests they stand behind yours.";

/** True for an icon that draws another company's mark: one in the brand group, or tagged as a brand. */
export const isBrand = (doc: IconDoc): boolean => doc.group === BRAND_GROUP || doc.tags.includes('brand');

/** An icon's notes as paragraphs of HTML, with the brand note on every icon that draws someone else's mark. */
export const iconNotes = (doc: IconDoc): readonly string[] => [
  ...(doc.notes ?? []),
  ...(isBrand(doc) ? [BRAND_NOTE] : []),
];

/** The props every animated icon takes, each beside the attribute that does the same in plain HTML. */
export const ICON_PROPS: readonly Prop[] = [
  {
    name: 'trigger',
    html: 'data-trigger',
    values: 'hover, loop, none',
    fallback: 'hover',
    description:
      'Hover the icon or its control to play it once. Use loop to repeat. Omit the attribute in HTML to turn off automatic playback.',
  },
  {
    name: 'playing',
    html: 'data-playing',
    values: 'true, false',
    fallback: 'false',
    description:
      'Set <code>playing</code> to true or call <code>play(icon)</code> in HTML to play once. After playback, set it back to false or call <code>stop(icon)</code> to release the animation and restore sharp edges.',
  },
  {
    name: 'variant',
    html: 'data-variant',
    values: 'line, solid, fill',
    fallback: 'line',
    description:
      'Use <code>solid</code> or its alias <code>fill</code> for a filled shape. Each style has a fixed stroke.',
  },
  { name: 'size', html: '--cz-ani-size', values: 'A number of pixels, or any CSS length', fallback: '24px' },
];

/** The custom properties every icon reads, set on it or on anything around it: name, what it does, default. */
export const ICON_PROPERTIES: readonly (readonly [name: string, what: string, fallback: string])[] = [
  [
    'color',
    'Icons inherit the text colour through <code>currentColor</code>. To fade an icon evenly where strokes meet, use an opaque colour and set <code>opacity</code> on the SVG.',
    'inherited',
  ],
  ['--cz-ani-size', 'Sets the width and height together. The stroke scales with the drawing.', '<code>24px</code>'],
  [
    '--cz-ani-speed',
    'Controls playback speed. Use <code>2</code> for double speed or <code>0.5</code> for half speed.',
    '<code>1</code>',
  ],
  [
    '--cz-ani-cutout',
    'The colour behind the icon. Solid draws its cutouts in it, and Line uses it so a sheet in front hides what passes behind; without it, Line draws every outline. Match it to the surface.',
    'the page in Solid, none in Line',
  ],
];

/** How every icon plays in plain HTML, after what is particular to one icon. */
export const ICON_HTML: readonly string[] = [
  '<code>play(icon)</code> from <code>./crumza/icons/icon.js</code> plays an icon once from the start, even while it is playing, and <code>stop(icon)</code> returns it to rest.',
  'A hover plays it from the icon itself, or from the <code>button</code>, <code>a</code>, <code>summary</code>, <code>label</code> or <code>[role="button"]</code> around it. Give any other element <code>data-ani-trigger</code> to do the same.',
];

/** What every icon does for assistive technology and for less motion. */
export const ICON_ACCESSIBILITY: readonly string[] = [
  'Each icon uses <code>aria-hidden="true"</code> and <code>focusable="false"</code>. Give its control a text label. A button with only an icon needs its own <code>aria-label</code>.',
  'A hover play also starts when the keyboard focuses the control around the icon, and on a press on touch screens. It plays while the pointer, the focus or the finger stays, and settles back to rest when it leaves.',
  'With less motion asked for, by the system or by <code>data-motion="reduce"</code>, icons stay in their resting pose.',
];
