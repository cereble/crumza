import type { Example, IconDesign, IconDoc } from '../types.ts';
import { type Drawn, iconSvg, importPath, reactName } from './assets.ts';

/** A React example: the icons it uses imported from the icon's own file, then one component named Example. */
const react = (doc: IconDoc, names: readonly string[], body: string, extra = ''): string => `
${extra}import { ${[...new Set(names)].join(', ')} } from '${importPath(doc)}';

export function Example() {
  return ${body};
}`;

/** Several elements in React, wrapped in a fragment. */
const fragment = (lines: readonly string[]): string => `(
    <>
${lines.map((line) => `      ${line}`).join('\n')}
    </>
  )`;

/** A design in JSX with the props that match what `iconSvg` drew. */
const jsx = (name: string, options: Drawn = {}): string =>
  `<${name}${options.trigger && options.trigger !== 'hover' ? ` trigger="${options.trigger}"` : ''}${options.variant ? ` variant="${options.variant}"` : ''}${options.size ? ` size={${options.size}}` : ''} />`;

/* Use the same size and drawing in the live stage and in the snippet it offers to copy. */
export function iconSample(doc: IconDoc, design: IconDesign, solid = false): Example {
  const name = reactName(doc, design);
  const look: Drawn = solid ? { size: 96, variant: 'fill' } : { size: 96 };
  return {
    html: iconSvg(doc, design, look),
    react: react(doc, [name], jsx(name, look)),
  };
}

/**
 * An icon page's examples: the icon itself, then its designs, the two styles, sizes, triggers and its place in a
 * button. Each one's HTML is the preview and the HTML code; its React module is compiled by scripts/check-snippets.ts.
 */
export function iconExamples(doc: IconDoc): Example[] {
  const [first] = doc.designs;
  if (!first) return [];
  const name = reactName(doc, first);
  const sizes = [16, 24, 32, 48];
  const items: Example[] = [iconSample(doc, first)];
  if (doc.designs.length > 1) {
    items.push({
      title: 'Designs',
      description: `Compare the motion of all ${doc.designs.length} designs included in this family.`,
      html: doc.designs.map((design) => iconSvg(doc, design, { size: 48 })).join('\n'),
      react: react(
        doc,
        doc.designs.map((design) => reactName(doc, design)),
        fragment(doc.designs.map((design) => jsx(reactName(doc, design), { size: 48 }))),
      ),
    });
  }
  items.push(
    {
      title: 'Line and solid',
      description:
        'Use <code>fill</code> to switch to Solid. For details cut out of a shape, match <code>--cz-ani-cutout</code> to the background.',
      html: [iconSvg(doc, first, { size: 48 }), iconSvg(doc, first, { size: 48, variant: 'fill' })].join('\n'),
      react: react(doc, [name], fragment([jsx(name, { size: 48 }), jsx(name, { size: 48, variant: 'solid' })])),
    },
    {
      title: 'Sizes',
      description:
        'Icons default to 24 px. Set <code>size</code> in React or <code>--cz-ani-size</code> in CSS to scale the entire drawing.',
      html: sizes.map((size) => iconSvg(doc, first, { size })).join('\n'),
      react: react(doc, [name], fragment(sizes.map((size) => jsx(name, { size })))),
    },
    {
      title: 'Triggers',
      description: 'The first icon plays on hover or touch. The second repeats until you turn on reduced motion.',
      html: [iconSvg(doc, first, { size: 48 }), iconSvg(doc, first, { size: 48, trigger: 'loop' })].join('\n'),
      react: react(doc, [name], fragment([jsx(name, { size: 48 }), jsx(name, { size: 48, trigger: 'loop' })])),
    },
    {
      title: 'In a button',
      description:
        'Hover or focus the <a href="/docs/components/button/">button</a> to play the icon. On touch screens, press anywhere on the button.',
      html: `<button class="cz-button" data-variant="soft" data-tone="neutral" type="button">
  ${iconSvg(doc, first, { size: 16 }).replace(/\n/g, '\n  ')}
  ${doc.name}
</button>`,
      react: react(
        doc,
        [name],
        `(
    <Button variant="soft" tone="neutral">
      ${jsx(name, { size: 16 })}
      ${doc.name}
    </Button>
  )`,
        "import { Button } from './crumza/components/button';\n",
      ),
    },
  );
  return items;
}
