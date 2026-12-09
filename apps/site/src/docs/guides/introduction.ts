import { code } from '../render.ts';
import type { Guide } from '../types.ts';

export const introduction: Guide = {
  slug: 'introduction',
  title: 'Introduction',
  summary:
    'Crumza is a component kit for React and plain HTML. Its CLI copies each component into your project as source you own: black and white by default, your brand in one line.',
  sections: [
    {
      title: 'What Crumza is',
      body: `<p>Crumza is not a package you import from. The <code>crumza</code> command copies each component into your project as plain source: its stylesheet, and its React component or, for a plain HTML page, its behaviour. From then on the code is yours to read and change, by hand or with an AI agent. Nothing it copies needs a runtime library besides React.</p>
<p>Install it:</p>
${code('npm i crumza', 'sh')}
<p>Then set it up and add the components you need:</p>
${code('npx crumza init\nnpx crumza add button tabs dialog', 'sh')}
<p>This is the model shadcn/ui made familiar, with three differences: the same components work on plain HTML pages, your whole palette comes from one colour, and everything moves on real springs.</p>
<p>Crumza is an alpha. Names and markup can still change between versions.</p>`,
    },
    {
      title: 'Black and white, or your brand',
      body: `<p>Start plain, black and white like these docs, or set one brand colour. Every scale follows from it, live in the browser, in light and dark mode: pages, fills, lines, text and the labels on solid fills. Each is kept readable. Text reads at 4.5:1 on every soft background, strong text at 7:1, outlines at 3:1 and labels at 4.5:1 on their fill.</p>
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
  <li><a href="/docs/components/">Forty-three components</a>: actions, forms, navigation, overlays, feedback and display.</li>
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
