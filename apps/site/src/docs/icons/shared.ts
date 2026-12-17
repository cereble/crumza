/**
 * What every animated icon shares, written once for the icon pages and for the Markdown that `npx crumza view icon`
 * and llms-full.txt carry. HTML allowed, as in the rest of the docs data.
 */
import type { Prop } from '../types.ts';

/** The props every animated icon takes, each beside the attribute that does the same in plain HTML. */
export const ICON_PROPS: readonly Prop[] = [
  {
    name: 'trigger',
    html: 'data-trigger',
    values: 'hover, loop, none',
    fallback: 'hover',
    description:
      'A hover is of the icon, or of the button, link or label around it. In HTML, leave the attribute out for none.',
  },
  {
    name: 'playing',
    html: 'data-playing',
    values: 'true, false',
    fallback: 'false',
    description:
      'Plays it once from the start each time it turns true. In HTML, <code>play(icon)</code> sets the attribute afresh.',
  },
  { name: 'variant', html: 'data-variant', values: 'line, fill', fallback: 'line' },
  { name: 'size', html: '--cz-ani-size', values: 'A number of pixels, or any CSS length', fallback: '24px' },
];

/** The custom properties every icon reads, set on it or on anything around it: name, what it does, default. */
export const ICON_PROPERTIES: readonly (readonly [name: string, what: string, fallback: string])[] = [
  ['color', 'Icons draw in <code>currentColor</code>, so they take the colour of the text around them.', 'inherited'],
  [
    '--cz-ani-size',
    'Width and height. Size an icon through this or <code>size</code>, so its stroke follows.',
    '<code>24px</code>',
  ],
  ['--cz-ani-stroke', 'Stroke width, in the units of the 24 by 24 drawing.', '<code>1.5</code>'],
  [
    '--cz-ani-speed',
    'How fast it plays: <code>2</code> is twice as fast, <code>0.5</code> half as fast.',
    '<code>1</code>',
  ],
  [
    '--cz-ani-cutout',
    'In the fill style, the colour of details cut out of filled shapes. Set it to the colour behind the icon.',
    'the page',
  ],
];

/** How every icon plays in plain HTML, after what is particular to one icon. */
export const ICON_HTML: readonly string[] = [
  '<code>play(icon)</code> from <code>icons/icon</code> plays an icon once from the start, even while it is playing, and <code>stop(icon)</code> returns it to rest.',
  'A hover plays it from the icon itself, or from the <code>button</code>, <code>a</code>, <code>summary</code>, <code>label</code> or <code>[role="button"]</code> around it. Give any other element <code>data-ani-trigger</code> to do the same.',
];

/** What every icon does for assistive technology and for less motion. */
export const ICON_ACCESSIBILITY: readonly string[] = [
  'Every icon is drawn with <code>aria-hidden="true"</code> and <code>focusable="false"</code>: it stands beside a label, never for one. A button with only an icon needs its own <code>aria-label</code>.',
  'A hover play also starts when the keyboard focuses the control around the icon, and on a press on touch screens. It plays while the pointer, the focus or the finger stays, and settles back to rest when it leaves.',
  'With less motion asked for, by the system or by <code>data-motion="reduce"</code>, icons stay in their resting pose.',
];
