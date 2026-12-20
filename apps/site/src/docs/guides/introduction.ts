import { kit } from '../kit.ts';
import { code } from '../render.ts';
import type { Guide } from '../types.ts';

// Counted from the registry, so the numbers follow it.
const COMPONENTS = [...kit().items.values()].filter((item) => item.type === 'component');
const COMPONENT_COUNT = COMPONENTS.length;
const DESKTOP_COUNT = COMPONENTS.filter((item) => !item.files.some((file) => file.path.endsWith('.tsx'))).length;

export const introduction: Guide = {
  slug: 'introduction',
  title: 'Introduction',
  summary:
    'Crumza is a motion design system for websites, desktop apps and mobile apps built with web technologies. Start with plain HTML and CSS or React. The CLI copies each component into your project as editable source.',
  sections: [
    {
      title: 'What Crumza is',
      body: `<p>Use the same controls on a website, in a desktop webview or in a mobile app that renders HTML. Pointer and keyboard input work alongside touch. The default density gives you compact controls on desktop and more room for fingers on touchscreens.</p>
<p>Run the <code>crumza</code> command to copy a component into your project. It includes a stylesheet and either a React component or the behaviour for a plain HTML page. You can read the source, change it and keep your edits.</p>
<p>Install the CLI in your project.</p>
${code('npm i crumza', 'sh')}
<p>Initialise Crumza and choose your first components.</p>
${code('npx crumza init\nnpx crumza add button tabs dialog', 'sh')}
<p>Explore the <a href="/docs/components/">component gallery</a> to try more controls and copy the commands for your package manager.</p>
<p>Crumza is a beta. Names and markup can still change before 1.0.</p>`,
    },
    {
      title: 'Black and white, or your brand',
      body: `<p>Start with the default sage palette, choose black and white with <code>--brand plain</code>, or set one brand colour. Every scale follows from it, live in the browser, in light and dark mode: pages, fills, lines, text and the labels on solid fills. Each is kept readable. Text reads at 4.5:1 on every soft background, strong text at 7:1, outlines at 3:1 and labels at 4.5:1 on their fill.</p>
${code(':root {\n  --cz-brand-primary: #2a78d6;\n}', 'css')}
<p>There are no borders and no shadows. Layers separate by tone, overlays by a tint or a dimmed page, and corners are rounded, squircle or sharp. See <a href="/docs/theming/">Theming</a>.</p>`,
    },
    {
      title: 'Motion on real springs',
      body: `<p>Plates glide between tabs, dialogs grow out of the button that opened them, numbers roll. Every one of these runs on a spring that keeps its speed when interrupted, so nothing restarts or jumps. Ask your system for less motion and it lands at once; a change made from the keyboard lands at once too. See <a href="/docs/motion/">Motion</a>.</p>`,
    },
    {
      title: 'React and plain HTML',
      body: `<p>Both get the same markup, the same classes and the same ARIA. In React, components keep their state in React and can be controlled. On a plain HTML page, the markup works on its own and one call, <code>enhance()</code>, adds the motion and the keyboard handling. See <a href="/docs/react/">React</a> and <a href="/docs/html/">Plain HTML</a>.</p>`,
    },
    {
      title: 'Plain CSS, Tailwind if you want it',
      body: `<p>Every component is plain CSS in cascade layers, so Crumza needs nothing else. If you use Tailwind 4, <code>crumza init --tailwind</code> gives it your brand, so <code>bg-primary</code>, <code>text-ink-2</code> and the rest follow it.</p>`,
    },
    {
      title: 'What you get',
      body: `<ul class="docs-list">
  <li><a href="/docs/components/">${COMPONENT_COUNT} components</a> across actions, forms, navigation, overlays, feedback, display and desktop. The ${DESKTOP_COUNT} <a href="/showcase/desktop/">desktop parts</a> are plain HTML with a behaviour, which <code>useBehavior</code> wires in React.</li>
  <li>The core: tokens, the live brand, colour roles, base styles and the shared motion parts.</li>
  <li>Helpers: springs and gliding plates, theme switching, DOM events, React helpers, and the brand recipe as a script.</li>
  <li>The CLI: <code>init</code>, <code>add</code>, <code>remove</code>, <code>list</code>, <code>view</code>, <code>diff</code>, <code>info</code> and <code>build</code>. See <a href="/docs/cli/">CLI</a>.</li>
</ul>`,
    },
    {
      title: 'Next steps',
      body: `<p>Set Crumza up in your project with <a href="/docs/installation/">Installation</a>, then browse <a href="/docs/components/">all components</a>.</p>`,
    },
  ],
};
