import { GITHUB, NPM, VERSION } from '../site.ts';

export const about = `
<article class="prose" aria-labelledby="about-title">
  <h1 id="about-title" class="display">About Crumza.</h1>
  <p class="prose-lede">Crumza (one word, capital C) is a component kit for React and plain HTML. Set one brand colour and every colour follows, live, in light and dark mode, each kept readable. Its CLI, <code>crumza</code>, copies each component into your project as source you own.</p>
  <p>Crumza is not a CSS framework like Tailwind, not a design tool, and not a library you import components from. Once a component is in your project, it is your file: Crumza never updates it behind your back.</p>

  <h2 class="display">How it works.</h2>
  <p><strong>One colour in, a whole palette out.</strong> You set <code>--cz-brand-primary</code>, and the browser works out twelve steps in each of eight colour families, for light and dark, from it. Change the variable and the page follows at once. The same recipe runs in script, for checking a brand guideline or for anything that is not a web page.</p>
  <p><strong>Components you own.</strong> Each component is a stylesheet, a React component and a small behaviour for plain HTML. The CLI copies the ones you ask for, with what they need, into one folder, <code>src/crumza</code> by default.</p>
  <p><strong>Real springs.</strong> Every move runs on a spring that keeps its speed when interrupted. Reduced motion keeps the fades and drops every distance.</p>

  <h2 class="display">What it promises.</h2>
  <ul>
    <li>Text reads at 4.5:1 or better on every soft background, strong text at 7:1, outlines at 3:1, and labels at 4.5:1 on their fill.</li>
    <li>No borders and no shadows: layers part by tone, overlays by a tint or a dimmed page.</li>
    <li>Focus shows the way hover does, never as a ring, except in forced colours, where the system draws one.</li>
    <li>Right-to-left pages mirror. Keyboard changes land at once.</li>
    <li>No runtime dependencies beyond React.</li>
  </ul>

  <h2 class="display">Questions.</h2>
  <h3>Is Crumza free?</h3>
  <p>Yes. It is open source under the MIT licence. A Pro registry with more components and blocks is planned; the free kit stays complete and free.</p>
  <h3>Does it need Tailwind?</h3>
  <p>No. Every component is plain CSS in cascade layers. In a Tailwind 4 project, <code>crumza init</code> orders the layers so your utilities still win, and <code>--tailwind</code> also gives your brand to Tailwind's theme.</p>
  <h3>Which frameworks does it support?</h3>
  <p>React, and plain HTML, where one call, <code>enhance()</code>, adds the motion and keyboard handling to the markup.</p>
  <h3>How do I change a component?</h3>
  <p>Open its file in <code>src/crumza/components</code> and edit it. <code>crumza diff</code> shows your changes against the registry's copy.</p>

  <h2 class="display">Where to find it.</h2>
  <p>Version ${VERSION} is an alpha: names and markup can still change. The source is on <a class="cz-link" href="${GITHUB}">GitHub</a> and the CLI on <a class="cz-link" href="${NPM}">npm</a>.</p>
</article>`;
