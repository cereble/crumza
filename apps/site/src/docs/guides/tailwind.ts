import { code, names, note } from '../render.ts';
import type { Guide } from '../types.ts';

const WITH_UTILITIES = `
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-fill-1 p-4">
      <p className="text-sm text-ink-2">Two invoices are due this week.</p>
      <Button className="ml-auto" size="sm">
        Pay now
      </Button>
    </div>
  );
}`;

const UTILITIES: readonly (readonly [string, string])[] = [
  ['bg-primary, text-on-primary', 'A filled part in the brand colour, and the text on it'],
  ['bg-page', 'The page'],
  ['bg-fill-1 to bg-fill-4', 'Surfaces, each a step more ink in the paper: cards, wells, hovers'],
  ['text-ink, text-ink-2, text-ink-3', 'Text: strong, secondary, quiet'],
  ['bg-wash, bg-wash-2', 'A see-through tint for hovers and selections'],
  ['bg-field', 'The fill of an input'],
  [
    'bg-primary-3, text-danger-11',
    'Any step of any scale: primary, secondary, accent, neutral, danger, warning, success, info',
  ],
  ['rounded-xs to rounded-xl', "Crumza's corner sizes"],
  ['font-sans, font-mono', "Crumza's faces"],
];

export const tailwind: Guide = {
  slug: 'tailwind',
  title: 'Tailwind',
  summary:
    'Tailwind is optional. Crumza is plain CSS; in a Tailwind 4 project its layers keep out of your way, and init --tailwind turns your brand into Tailwind colours, corners and fonts.',
  snippets: [WITH_UTILITIES],
  sections: [
    {
      title: 'Crumza beside Tailwind',
      body: `<p>Crumza needs nothing but CSS. When <code>init</code> finds Tailwind 4, in <code>package.json</code> or as <code>@import "tailwindcss"</code> in your stylesheet, it puts one line first in your stylesheet, so Tailwind's reset sits under Crumza and your utilities sit over it:</p>
${code('@layer theme, base, crumza, components, utilities;\n@import "tailwindcss";\n@import "./crumza/crumza.css";', 'css')}
<p>To use your brand in Tailwind's own utilities as well, ask for the bridge:</p>
${code('npx crumza init --tailwind', 'sh')}
<p>It writes <code>tailwind.css</code> beside your theme, which <code>crumza.css</code> imports. It hands Crumza's tokens to Tailwind with <code>@theme inline</code>, so each utility reads the live variable: a brand set on one element, and dark mode, carry through.</p>
${code('@theme inline {\n  --color-primary: var(--cz-primary-9);\n  --color-on-primary: var(--cz-on-primary);\n  --color-ink-2: var(--cz-ink-2);\n  --color-fill-1: var(--cz-fill-1);\n  --radius-lg: var(--cz-radius-lg);\n  --font-sans: var(--cz-font);\n  /* and the rest of the scales */\n}', 'css', 'src/crumza/tailwind.css')}`,
    },
    {
      title: 'Utilities in your brand',
      body: `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">Utility</th><th scope="col">What it is</th></tr></thead>
  <tbody>
    ${UTILITIES.map(([name, what]) => `<tr><td class="docs-prop">${names(name)}</td><td>${what}</td></tr>`).join(
      '\n    ',
    )}
  </tbody>
</table></div>
<p>They work beside Crumza's components, and on them: a utility in <code>className</code> wins over the component's own style.</p>
${code(WITH_UTILITIES, 'tsx')}`,
    },
    {
      title: 'Without Tailwind',
      body: `<p>Every component is a plain stylesheet in the <code>crumza</code> layer, so Crumza needs nothing else. Without <code>--tailwind</code>, <code>init</code> writes no <code>tailwind.css</code>, and in a project with no Tailwind it adds no layer line either.</p>`,
    },
    {
      title: 'Tailwind 3',
      body: `${note("<p>Tailwind 3's reset sits outside every layer, so it restyles Crumza's controls. Move to Tailwind 4, or turn Tailwind 3's preflight off. <code>init</code> warns when it finds Tailwind 3.</p>")}`,
    },
  ],
};
