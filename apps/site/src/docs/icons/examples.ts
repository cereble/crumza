import type { Example, IconDoc } from '../types.ts';
import { type Drawn, hasFill, iconSvg, importPath, reactName } from './assets.ts';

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

/**
 * An icon page's examples: the icon itself, then its designs, the two styles, sizes, triggers and its place in a
 * button. Each one's HTML is the preview and the HTML code; its React module is compiled by scripts/check-snippets.ts.
 */
export function iconExamples(doc: IconDoc): Example[] {
  const [first] = doc.designs;
  if (!first) return [];
  const name = reactName(doc, first);
  const filled = doc.designs.find((design) => hasFill(doc, design)) ?? first;
  const filledName = reactName(doc, filled);
  const sizes = [16, 24, 32, 48];
  const items: Example[] = [
    {
      description: 'Hover the icon to play it.',
      html: iconSvg(doc, first, { size: 64 }),
      react: react(doc, [name], jsx(name, { size: 64 })),
    },
  ];
  if (doc.designs.length > 1) {
    items.push({
      title: 'Designs',
      description: `${doc.name} comes in ${doc.designs.length} designs, each with a motion of its own: ${doc.designs.map((design) => design.label).join(', ')}.`,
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
      title: 'Line and fill',
      description: `Every icon has a line and a fill style. The fill style fills its shapes; details cut out of them take <code>--cz-ani-cutout</code>, the colour behind the icon, which is the page unless you set it.${filled === first ? '' : ` Shown with ${filled.label}, the design with shapes to fill.`}`,
      html: [iconSvg(doc, filled, { size: 48 }), iconSvg(doc, filled, { size: 48, variant: 'fill' })].join('\n'),
      react: react(
        doc,
        [filledName],
        fragment([jsx(filledName, { size: 48 }), jsx(filledName, { size: 48, variant: 'fill' })]),
      ),
    },
    {
      title: 'Sizes',
      description:
        'An icon is 24 px unless told otherwise. Size it with <code>size</code>, or with <code>--cz-ani-size</code> on it or on anything around it, so its stroke follows.',
      html: sizes.map((size) => iconSvg(doc, first, { size })).join('\n'),
      react: react(doc, [name], fragment(sizes.map((size) => jsx(name, { size })))),
    },
    {
      title: 'Triggers',
      description:
        'A hover plays it once, and so do keyboard focus on the control around it and a press on touch screens. A loop plays it round and round.',
      html: [iconSvg(doc, first, { size: 48 }), iconSvg(doc, first, { size: 48, trigger: 'loop' })].join('\n'),
      react: react(doc, [name], fragment([jsx(name, { size: 48 }), jsx(name, { size: 48, trigger: 'loop' })])),
    },
    {
      title: 'In a button',
      description:
        'Inside a button, a link or a label, the whole control plays the icon, not only its own pixels. Here it sits in a <a href="/docs/components/button/">button</a>.',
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
