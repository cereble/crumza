import { code, note } from '../render.ts';
import type { Guide } from '../types.ts';

const PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="crumza/crumza.css">
</head>
<body>
  <button type="button" class="cz-button" data-variant="solid">Save changes</button>

  <script type="module">
    import { enhance } from './crumza/enhance.js';
    enhance();
  </script>
</body>
</html>`;

const LATER = `import { enhance } from './crumza/enhance.js';

const panel = document.querySelector('#results');
panel.innerHTML = await fetch('/results').then((response) => response.text());
const undo = enhance(panel);

// Later, before the panel goes away:
undo();`;

const EVENTS = `const menu = document.querySelector('#actions');
menu.addEventListener('cz:select', (event) => {
  console.log(event.detail.value, event.detail.label);
});`;

export const html: Guide = {
  slug: 'html',
  title: 'Plain HTML',
  summary:
    'Crumza on a page with no framework: the markup works on its own, and one call adds the motion and the keyboard handling.',
  sections: [
    {
      title: 'Set up',
      body: `<p>In a folder with no <code>package.json</code>, or with <code>--framework html</code>, <code>init</code> sets Crumza up for plain HTML: each component comes with a small behaviour instead of a React component.</p>
${code('npx crumza init --framework html\nnpx crumza add button tabs dialog', 'sh')}
<p>Link the stylesheet, write the markup from each component's page, and call <code>enhance()</code> once:</p>
${code(PAGE, 'html', 'index.html')}`,
    },
    {
      title: 'enhance()',
      body: `<p><code>enhance()</code> finds every Crumza component in the page and wires it: motion, keys, focus and ARIA. It returns one function that undoes it all. The CLI writes <code>enhance</code> from the behaviours in your folder and rewrites it whenever you add or remove a component, so it only holds what you use.</p>
<p>One call at start wires every part, now and later: what a router, htmx or your own script adds is wired as it lands, and undone when it leaves. To turn that off, call <code>enhance(document, { watch: false })</code> and wire later markup yourself with <code>enhance(root)</code>:</p>
${code(LATER, 'tsx')}`,
    },
    {
      title: 'Imports without a bundler',
      body: `<p>A browser that loads modules straight from your files needs each file's full name, extension included. Import the libraries the same way: <code>./crumza/lib/theme.js</code>, <code>./crumza/lib/motion/index.js</code>, <code>./crumza/components/toaster.js</code>. With a bundler such as Vite, the short paths of the React examples work too: <code>./crumza/lib/motion</code>.</p>
${code("import { setMode } from './crumza/lib/theme.js';\nimport { toaster } from './crumza/components/toaster.js';", 'tsx')}`,
    },
    {
      title: 'Attributes, not classes, for state',
      body: `<p>Components read their options from <code>data-</code> attributes, so markup stays readable and a framework that owns <code>class</code> cannot wipe them: <code>data-variant</code>, <code>data-tone</code>, <code>data-size</code>. Native elements do the rest: <code>&lt;dialog&gt;</code> for dialogs, <code>popover</code> for menus, <code>&lt;details&gt;</code> for accordions, <code>&lt;input type="range"&gt;</code> for sliders.</p>
${code('<button type="button" class="cz-button" commandfor="confirm" command="show-modal">Delete project</button>\n<dialog class="cz-dialog" id="confirm">...</dialog>', 'html')}`,
    },
    {
      title: 'Events',
      body: `<p>Where a choice is made, components fire an event you can listen for. Menus, the combobox and the command palette fire <code>cz:select</code> with the item, its value and its label; a full code input fires <code>cz:complete</code>, and a chip input fires <code>cz:change</code> with its values.</p>
${code(EVENTS, 'tsx')}
${note('<p>Each component page lists its events and functions under In plain HTML.</p>')}`,
    },
  ],
};
