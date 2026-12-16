import { GITHUB, NPM, VERSION } from '../site.ts';
import { icon } from './parts.ts';

const questions = [
  ['Is Crumza free?', 'Yes. The kit is open source under the MIT licence.'],
  [
    'Does it need Tailwind?',
    'No. Components use plain CSS in cascade layers. In a Tailwind 4 project, <code>crumza init --tailwind</code> also exposes brand colours and corners as utilities.',
  ],
  [
    'Which frameworks can I use?',
    'Choose React or plain HTML. In plain HTML, call <code>enhance()</code> to add keyboard handling and motion to the markup.',
  ],
  [
    'How do I change a component?',
    'Edit the file in <code>src/crumza/components</code>. Run <code>crumza diff</code> to compare your work with the registry copy. Your changes stay in your project.',
  ],
  [
    'How stable is the API?',
    `Version ${VERSION} is an alpha. Names and markup may change between releases. Find the source on <a class="cz-link" href="${GITHUB}">GitHub</a> and the CLI on <a class="cz-link" href="${NPM}">npm</a>.`,
  ],
];

export const about = `
<article class="story wrap">
  <header class="story-head">
    <h1 class="display">About <em>Crumza.</em></h1>
    <p>Crumza is a motion design system for websites, desktop apps and mobile apps. Its springs follow your gestures, even when you change direction mid-drag. Copy the source into a plain HTML or React project.</p>
  </header>
  <section class="principles" aria-label="Design principles">
    <div><h2>Colour</h2><p>Set <code>--cz-brand-primary</code> to generate eight colour scales in light and dark mode. The browser calculates all twelve steps of each scale as the brand changes.</p><a class="more" href="/docs/theming/">Theming ${icon('i-arrow')}</a></div>
    <div><h2>Motion</h2><p>Menus glide, numbers roll and panels follow your hand. An interrupted spring carries its speed into the next movement. Reduced motion keeps changes in place.</p><a class="more" href="/docs/motion/">Try the springs ${icon('i-arrow')}</a></div>
    <div><h2>Clarity</h2><p>Tonal changes separate layers and highlight keyboard focus. The palette targets a contrast ratio of at least 4.5 to 1 for text on soft backgrounds and labels on solid fills.</p><a class="more" href="/docs/accessibility/">Accessibility ${icon('i-arrow')}</a></div>
  </section>
  <section class="story-row">
    <h2>Common questions</h2>
    <div class="cz-accordion" data-exclusive>
      ${questions.map(([question, answer]) => `<details><summary>${question}</summary><div class="cz-accordion-panel"><div class="cz-accordion-body">${answer}</div></div></details>`).join('')}
    </div>
  </section>
</article>`;
