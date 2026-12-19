/**
 * The code the icon stage shows for what it draws, in React and plain HTML. Pure, so the stage writes it in the browser
 * and scripts/check-snippets.ts compiles the React against the real icons.
 */

/** How an icon is drawn: its size, style, speed, colour and what plays it. */
export interface IconLook {
  /** Width and height in pixels. */
  readonly size: number;
  readonly variant: 'line' | 'fill';
  /** 2 plays twice as fast, 0.5 half as fast. */
  readonly speed: number;
  /** A CSS colour, or null for the colour of the text around it. */
  readonly colour: string | null;
  /** A hover of it or of the control around it, a loop, or a press that plays it once from the start. */
  readonly plays: 'hover' | 'loop' | 'press';
}

/** What every animated icon is drawn with unless told otherwise, so the code leaves those out. */
export const DEFAULTS: IconLook = { size: 24, variant: 'line', speed: 1, colour: null, plays: 'hover' };

/** The stage's look when it first opens: large enough to see each part move. */
export const STAGE_LOOK: IconLook = { ...DEFAULTS, size: 152 };

/** One design of an icon, as the code names it. */
export interface DesignSource {
  /** The icon's page and file: menu. */
  readonly slug: string;
  /** The icon's name, for the label of a button that plays it: Menu. */
  readonly name: string;
  /** Its React component: MenuIcon2. */
  readonly component: string;
  /** Its markup for plain HTML, as the icon's own file writes it, with data-trigger="hover". */
  readonly markup: string;
}

const number = (value: number): string => String(Number(value.toFixed(2)));

/** The custom properties and colour the look sets, beyond the size, as CSS property and value pairs. */
function styling(look: IconLook): [string, string][] {
  const pairs: [string, string][] = [];
  if (look.speed !== DEFAULTS.speed) pairs.push(['--cz-ani-speed', number(look.speed)]);
  if (look.colour) pairs.push(['color', look.colour]);
  return pairs;
}

const indent = (text: string, by: string): string =>
  text
    .split('\n')
    .map((line) => (line ? by + line : line))
    .join('\n');

/** The markup for plain HTML. A press is a button with a few lines of script that call play(). */
export function htmlCode(design: DesignSource, look: IconLook): string {
  const style = [
    ...(look.size === DEFAULTS.size ? [] : [`--cz-ani-size: ${number(look.size)}px`]),
    ...styling(look).map(([property, value]) => `${property}: ${value}`),
  ].join('; ');
  const trigger = look.plays === 'press' ? '' : ` data-trigger="${look.plays}"`;
  const svg = design.markup.replace(
    ' data-trigger="hover"',
    `${trigger}${look.variant === 'fill' ? ' data-variant="fill"' : ''}${style ? ` style="${style}"` : ''}`,
  );
  if (look.plays !== 'press') return svg;
  return `<button type="button" aria-label="${design.name}" data-play-on-press>
${indent(svg, '  ')}
</button>
<script type="module">
  import { play } from './crumza/icons/icon.js';

  for (const button of document.querySelectorAll('[data-play-on-press]:not([data-wired])')) {
    button.setAttribute('data-wired', '');
    button.addEventListener('click', () => play(button.querySelector('.cz-ani')));
  }
</script>`;
}

/** A React module with one exported component named Example, as the docs write every example. */
export function reactCode(design: DesignSource, look: IconLook): string {
  const pairs = styling(look);
  const custom = pairs.some(([property]) => property.startsWith('--'));
  const style = pairs.length
    ? `{{ ${pairs.map(([property, value]) => `${property.startsWith('--') ? `'${property}'` : property}: ${property === 'color' ? `'${value}'` : value}`).join(', ')} }${custom ? ' as CSSProperties' : ''}}`
    : '';
  const press = look.plays === 'press';
  const props = [
    ...(press ? ['key={presses}', 'trigger="none"', 'playing={presses > 0}'] : []),
    ...(look.variant === 'fill' ? ['variant="solid"'] : []),
    ...(look.plays === 'loop' ? ['trigger="loop"'] : []),
    ...(look.size === DEFAULTS.size ? [] : [`size={${number(look.size)}}`]),
    ...(style ? [`style=${style}`] : []),
  ];
  // One line while it reads as one; past that, a prop a line.
  const depth = press ? '      ' : '    ';
  const inline = `<${design.component}${props.map((prop) => ` ${prop}`).join('')} />`;
  const element =
    depth.length + inline.length <= 96
      ? inline
      : `<${design.component}\n${props.map((prop) => `${depth}  ${prop}`).join('\n')}\n${depth}/>`;
  const react = [...(custom ? ['type CSSProperties'] : []), ...(press ? ['useState'] : [])];
  const imports = [
    ...(react.length === 1 && custom ? ["import type { CSSProperties } from 'react';"] : []),
    ...(react.length > 1 || press ? [`import { ${react.join(', ')} } from 'react';`] : []),
    `import { ${design.component} } from './crumza/icons/${design.slug}';`,
  ].join('\n');
  if (!press) {
    return `${imports}

export function Example() {
  return ${element.includes('\n') ? `(\n    ${element}\n  )` : element};
}`;
  }
  return `'use client';

${imports}

export function Example() {
  const [presses, setPresses] = useState(0);
  return (
    <button type="button" aria-label="${design.name}" onClick={() => setPresses(presses + 1)}>
      ${element}
    </button>
  );
}`;
}
