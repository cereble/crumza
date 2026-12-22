import { floorWords } from '../../../../../packages/ui/scripts/targets.ts';
import { code, frameworks, note } from '../render.ts';
import type { Guide } from '../types.ts';

const USE_BUTTON = `
import { Button } from './crumza/components/button';

export function Example() {
  return <Button variant="solid">Save changes</Button>;
}`;

const HTML_PAGE = `
<link rel="stylesheet" href="crumza/crumza.css">

<button type="button" class="cz-button" data-variant="solid">Save changes</button>

<script type="module">
  import { enhance } from './crumza/enhance.js';
  enhance();
</script>`;

const TREE = `crumza.json          framework, TypeScript or JavaScript, the folder, other registries
src/crumza/
  crumza.css         imports everything below; the CLI keeps it in step
  crumza.lock.json   what the CLI wrote, so an update can tell its files from yours; commit it
  theme.css          your brand; written once by init, then yours
  tailwind.css       your brand as Tailwind tokens, with --tailwind
  core/              tokens, the live brand, colour roles, base styles, shared motion
  lib/               motion, DOM helpers, theme switching, React helpers
  components/        one stylesheet per component, and its React component or HTML behaviour`;

export const installation: Guide = {
  slug: 'installation',
  title: 'Installation',
  summary: 'Set Crumza up in a React or plain HTML project with one command, then add components as you need them.',
  snippets: [USE_BUTTON],
  sections: [
    {
      title: 'Requirements',
      body: `<ul class="docs-list">
  <li>Node 22.18 or later, to run the CLI.</li>
  <li>For React: React 19, since the components take <code>ref</code> as a prop.</li>
  <li>A current browser: ${floorWords()} or later. Crumza uses cascade layers, <code>light-dark()</code> and relative colours, and those are the oldest versions its colours work in. It is tested in Chromium, WebKit and Firefox, and on exactly those oldest versions.</li>
</ul>`,
    },
    {
      title: 'Install the CLI',
      body: `<p>Crumza is the <code>crumza</code> package on npm: the command that copies components into your project. Install it in your project, so everyone on the team runs the same version:</p>
${code('npm i crumza', 'sh')}
<p>To try it without installing, every command below also runs straight from npm with <code>npx</code>: <code>npx crumza init</code> fetches the latest version first.</p>`,
    },
    {
      title: 'Set up',
      body: `<p>Run <code>init</code> at the root of your project.</p>
${code('npx crumza init', 'sh')}
<p>It asks nothing it can find out for itself:</p>
<ul class="docs-list">
  <li>An empty folder gets plain HTML, CSS and JavaScript. The CLI detects React and TypeScript in existing projects. To request HTML explicitly, use <code>npx crumza init --framework html</code>. Your choices go in <code>crumza.json</code>.</li>
  <li>It copies the core into <code>src/crumza</code>, or <code>crumza</code> when there is no <code>src</code> folder, and writes your brand in <code>theme.css</code>.</li>
  <li>Tailwind is optional. Add <code>--tailwind</code> to write <code>tailwind.css</code> and expose your brand colours to Tailwind. See <a href="/docs/tailwind/">Tailwind</a>.</li>
  <li>It imports <code>crumza.css</code> into your app's stylesheet when it finds one, such as <code>src/index.css</code> or <code>app/globals.css</code>.</li>
</ul>
<p>Start in plain black and white with <code>--brand plain</code>, or with your colour:</p>
${code('npx crumza init --brand plain\nnpx crumza init --brand "#2a78d6"', 'sh')}
${note(`<p>Every option of <code>init</code> is in <a href="/docs/cli/">CLI</a>: the framework, the folder, TypeScript or JavaScript, and Tailwind.</p>`)}
<p>Crumza's styles sit in cascade layers, so any CSS outside a layer beats them, whatever order the files load in. A starter template's <code>body { color: ... }</code> or an unlayered reset would override Crumza's colours and fonts, dark mode included: remove those rules, or put them in a layer named before <code>crumza</code>, as <code>init</code> does for Tailwind 4:</p>
${code('@layer reset, crumza;\n\n@layer reset {\n  body {\n    margin: 0;\n  }\n}', 'css')}`,
    },
    {
      title: 'Add a component',
      body: `${code('npx crumza add button', 'sh')}
<p><code>add</code> brings what each component needs along with it. Then use it:</p>
${frameworks(USE_BUTTON, HTML_PAGE)}
<p>On a plain HTML page, <code>enhance()</code> adds the motion and the keyboard handling to everything on the page. The CLI rewrites <code>enhance</code> whenever you add or remove a component.</p>`,
    },
    {
      title: 'What lands in your project',
      body: `${code(TREE, 'sh')}
<p>Without TypeScript (<code>--javascript</code>), every file comes as JavaScript. Leave <code>crumza.css</code> and <code>crumza.lock.json</code> to the CLI; every other file is yours to change. <code>npx crumza diff</code> shows what you changed against the registry's copy.</p>`,
    },
    {
      title: 'Fonts and icons',
      body: `<p>Crumza sets its type in Inter and its code in Geist Mono, falling back to the system's faces. Load them as you like, or give your own in <code>theme.css</code>:</p>
${code(':root {\n  --cz-font: "Your Sans", ui-sans-serif, system-ui, sans-serif;\n  --cz-mono: "Your Mono", ui-monospace, monospace;\n}', 'css')}
<p>Crumza has its own animated icons: <code>npx crumza add icon-settings</code> adds one, and the <a href="/docs/icons/">icons</a> page shows them all. Any other 24 by 24 stroke icon with the class <code>cz-icon</code> fits too, Lucide's included: it takes the text colour and the right size inside every component.</p>`,
    },
    {
      title: 'Next.js',
      body: `<p>In the App Router, <code>init</code> imports <code>crumza.css</code> into <code>app/globals.css</code>. Use the components anywhere, server components included: each one that keeps state starts with <code>'use client'</code>, and the ones that only draw markup stay on the server and send no script. <a href="/docs/react/#next-js-app-router">React</a> shows the root layout and which props need a client component.</p>`,
    },
  ],
};
