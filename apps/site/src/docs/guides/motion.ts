import { code, note } from '../render.ts';
import type { Guide } from '../types.ts';

const SPRINGS: readonly (readonly [string, string, string])[] = [
  ['snappy', '620, 46', 'Settles fast with no overshoot: presses, small moves.'],
  ['smooth', '340, 36', 'Settles with no overshoot: panels, sheets, layout.'],
  ['lively', '520, 24', 'A touch of overshoot, for small things only: a switch thumb, a check.'],
  ['pop', '600, 19.5', 'More overshoot, for a dot or a badge arriving.'],
  ['lead, lag', '900, 58 and 300, 33', "A gliding plate's leading and trailing edges: why it stretches as it travels."],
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
      title: 'Springs, not durations',
      body: `<p>A spring has a stiffness and a damping instead of a duration. Turn it around mid-flight and it carries its speed into the new direction, as a real object would. Plates glide between tabs this way, dialogs grow out of the button that opened them, and numbers roll.</p>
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
      body: `<p><code>lib/motion</code> holds the springs and what the components build on them. <code>Spring</code> moves one number; all springs share one animation frame that stops when they rest.</p>
${code(SPRING_CODE, 'tsx')}
<p>Beside it: <code>glide()</code> for a plate that follows the choice, <code>reveal()</code> for a change that spreads as a circle, <code>roll()</code> and <code>countTo()</code> for numbers, <code>shake()</code> for a wrong value, and <code>expand()</code>, <code>collapse()</code> and <code>resize()</code> for layout.</p>`,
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
