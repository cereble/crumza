import { springLab } from '../../pages/spring-lab.ts';
import { code, note } from '../render.ts';
import type { Guide } from '../types.ts';

const SPRINGS: readonly (readonly [string, string, string])[] = [
  ['snappy', '780, 53', 'Settles fast with no overshoot: presses, small moves.'],
  ['smooth', '400, 38', 'Settles with no overshoot: panels, sheets, layout.'],
  ['lively', '580, 26', 'A touch of overshoot, for small things only: a switch thumb, a check.'],
  ['pop', '680, 21', 'More overshoot, for a dot or a badge arriving.'],
  [
    'lead, lag',
    '1050, 61 and 350, 35',
    "A gliding plate's leading and trailing edges: why it stretches as it travels.",
  ],
];

const SPRING_CODE = `import { SPRING, Spring } from './crumza/lib/motion';

const panel = document.querySelector('#panel');
const x = new Spring(0, {
  config: SPRING.smooth,
  onUpdate: (value) => panel.style.translate = \`\${value}px 0\`,
});

x.to(240); // heads there
x.to(0); // turned back mid-flight: it keeps its speed and comes round
await x.settled();`;

export const motion: Guide = {
  slug: 'motion',
  title: 'Motion',
  summary:
    'Everything in Crumza moves on real springs, which keep their speed when interrupted, so nothing restarts or jumps. Less motion is honoured everywhere.',
  sections: [
    {
      title: 'Spring presets',
      body: `<p>A spring has a stiffness and a damping instead of a duration. Turn it around mid-flight and it carries its speed into the new direction, as a real object would. Plates glide between tabs this way, dialogs grow out of the button that opened them, and numbers roll.</p>
${springLab}
<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">Spring</th><th scope="col">Stiffness, damping</th><th scope="col">For</th></tr></thead>
  <tbody>
    ${SPRINGS.map(([name, values, use]) => `<tr><td class="docs-prop"><code>${name}</code></td><td>${values}</td><td>${use}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>
<p>The same springs reach CSS as easing tokens, generated from the script so both move alike: <code>--cz-snappy</code>, <code>--cz-smooth</code>, <code>--cz-lively</code> and <code>--cz-pop</code>.</p>
${code('.panel {\n  transition: translate var(--cz-smooth);\n}', 'css')}`,
    },
    {
      title: 'In script',
      body: `<p><code>lib/motion</code> holds the springs and what the components build on them. Components that move bring it; on its own, add it with <code>npx crumza add motion</code>. <code>Spring</code> moves one number; all springs share one animation frame that stops when they rest.</p>
${code(SPRING_CODE, 'tsx')}
<p>Import from <code>./crumza/lib/motion</code> with a bundler or TypeScript. A plain page that loads its scripts as modules, with no bundler, names the file: <code>./crumza/lib/motion/index.js</code>. <code>npx crumza view motion</code> lists every export with its signature.</p>
<p>Beside it: <code>glide()</code> for a plate that follows the choice, <code>reveal()</code> for a change that spreads as a circle, <code>roll()</code> and <code>countTo()</code> for numbers, <code>shake()</code> for a wrong value, and <code>expand()</code>, <code>collapse()</code> and <code>resize()</code> for layout.</p>`,
    },
    {
      title: 'Page and panel transitions',
      body: `<p>Keep ordinary links between pages on the same origin. Add the following rule and call <code>pageTransitions()</code> in both documents before the first render. The next page opens from the bottom of the viewport. Going back uncovers the previous page. A shared preview can move between them. The browser owns navigation and history. Browsers without view transitions load the link as usual.</p>
${code('@media (prefers-reduced-motion: no-preference) {\n  @view-transition { navigation: auto; }\n}', 'css')}
${code("import { pageTransitions } from './crumza/lib/motion';\n\nconst dispose = pageTransitions();", 'tsx')}
<p>Give your header <code>data-cz-persist="header"</code> to hold it still. A single sidebar or bottom bar can use <code>side</code> or <code>footer</code>. For a shared preview, mark a link and give the destination preview the path of the page it comes from.</p>
${code('<a data-cz-origin href="/docs/components/button/">Button</a>\n\n<!-- On /docs/components/button/ -->\n<div data-cz-detail="/docs/components/">...</div>', 'html')}
<p>Try it in the <a class="cz-link" href="/docs/components/">component gallery</a>. Open a tile, then go back. Tabs and ribbons also animate within a page. Call <code>transitionPanel(element, step)</code> after revealing a custom panel. Pass the new index minus the old one for direction. Wide panels settle vertically so the columns stay aligned.</p>`,
    },
    {
      title: 'Less motion',
      body: `<p>When the system asks for less motion, or the page or any part of it has <code>data-motion="reduce"</code>, every spring lands at once and every distance is dropped. Fades and colour changes stay, briefly, so a change is still seen.</p>
${code('<html data-motion="reduce">', 'html')}
<p>Distances and size changes in the stylesheets are multiplied by <code>--cz-travel</code>, which is 1 normally and 0 with less motion. Use it in your own styles to do the same:</p>
${code('.toast {\n  translate: 0 calc(16px * var(--cz-travel));\n}', 'css')}
${note('<p>A change made from the keyboard lands at once too, so arrow keys never wait on an animation.</p>')}`,
    },
  ],
};
