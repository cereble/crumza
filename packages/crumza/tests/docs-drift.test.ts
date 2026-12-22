import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { COMPONENTS } from '../../../apps/site/src/docs/components/index.ts';
import { drift } from '../../../apps/site/src/docs/drift.ts';
import { guideItems, inline, itemAliases, itemDocs } from '../../../apps/site/src/docs/markdown.ts';
import type { ComponentDoc, Guide } from '../../../apps/site/src/docs/types.ts';

// Guides as the docs keep them: sections of block HTML, with the site's code blocks and a live demo.
const GUIDES: readonly Guide[] = [
  {
    slug: 'theming',
    title: 'Theming',
    summary: 'Your brand is a few CSS variables.',
    sections: [
      {
        title: 'One line',
        body: `<p>Set <code>--cz-brand-primary</code>. Try it:</p>
<div class="docs-brand" data-brand-demo><button type="button" class="docs-brand-pick">Ocean</button><span class="cz-avatar">AR</span></div>
<div class="docs-code"><p class="docs-code-label">theme.css</p><pre class="docs-pre" data-lang="css"><code><span class="tok">:root</span> { --cz-brand-primary: #2a78d6; }</code></pre></div>
<div class="docs-code docs-frameworks"><div class="docs-code-panel" data-pm="npm"><pre data-lang="sh"><code>npx crumza add theme</code></pre></div><div class="docs-code-panel" data-pm="pnpm"><pre data-lang="sh"><code>pnpm crumza add theme</code></pre></div></div>
<div class="docs-note"><p>Squircles use <code>corner-shape</code>.</p></div>
<ul class="docs-list"><li><code>setMode()</code> switches the mode.</li></ul>`,
      },
    ],
  },
  { slug: 'react', title: 'React', summary: 'Crumza for React.', sections: [] },
  { slug: 'motion', title: 'Motion', summary: 'Springs.', sections: [] },
];

// The docs are what an agent reads before it writes code, so they must say what the code does. These checks compare
// every component page with its component: props with the prop types, attributes and events with the behaviours, keys
// with the key handlers, and the add line with what the examples use.
describe('docs drift', () => {
  test('every component page agrees with its code', () => {
    assert.deepEqual(drift(COMPONENTS), []);
  });

  test('a page that leaves out what its behaviour does fails', () => {
    // The toolbar page as it once was: it named Tab as the only key and none of the toolbar's own attributes.
    const stale: ComponentDoc = {
      slug: 'toolbar',
      name: 'Toolbar',
      group: 'Actions',
      summary: 'A row of quiet icon buttons.',
      examples: [
        {
          html: '<div class="cz-toolbar" aria-label="Text"><button type="button" class="cz-button">Bold</button></div>',
          react: '',
        },
      ],
      props: [
        { name: 'aria-label', values: 'Text' },
        { name: 'orientation', values: 'horizontal' },
        { name: 'overflow', values: 'true, false', fallback: 'true' },
      ],
      keyboard: [['Tab', 'Moves from button to button.']],
    };
    const problems = drift([stale]).join('\n');
    // An option only React writes, an event, keys that come through the roving helper, a prop no component declares,
    // words the part needs, a prop the table leaves out, and a default the code writes otherwise.
    const expected = [
      'data-single',
      'cz:change',
      'ArrowLeft',
      'Home',
      'orientation',
      'data-label-more',
      'onPressedChange',
      'overflow is true by default, and the code false',
    ];
    for (const missing of expected) {
      assert.match(problems, new RegExp(missing), `the check should report ${missing}`);
    }
  });

  test('an example that needs an item its page does not name gets it on the add line', () => {
    const docs = itemDocs(COMPONENTS, []);
    // The dialog's form example uses a field, an input and buttons, which the dialog does not bring.
    assert.match(docs.get('dialog') ?? '', /```sh\nnpx crumza add dialog button field input\n```/);
  });
});

describe('docs for agents', () => {
  test('text from the docs data never turns into Markdown tags or links', () => {
    const text = inline('Rows of &lt;td&gt; cells; mail &lt;ada@example.com&gt; at <code>&lt;tr&gt;</code>.');
    assert.equal(text, 'Rows of \\<td> cells; mail \\<ada@example.com> at `<tr>`.');
  });

  test('every guide is an item in Markdown, without the page markup', () => {
    const [item] = guideItems(GUIDES);
    assert.equal(item?.name, 'guide-theming');
    const docs = item?.docs ?? '';
    // Outside code blocks, no tag of the page's own markup is left, nor a live demo's words.
    const prose = docs.replace(/(`{3,})[^\n]*\n[\s\S]*?\n\1/g, '').replace(/`[^`\n]*`/g, '');
    assert.doesNotMatch(prose, /<\/?(div|p|ul|li|code|pre|span|button)\b|Ocean|AR/);
    assert.match(docs, /`theme.css`:\n\n```css\n:root \{ --cz-brand-primary: #2a78d6; \}\n```/);
    assert.match(docs, /```sh\nnpx crumza add theme\n```/);
    assert.doesNotMatch(docs, /pnpm crumza/, 'a command shows once, in npm');
    assert.match(docs, /> Squircles use `corner-shape`\./);
    assert.match(docs, /- `setMode\(\)` switches the mode\./);
  });

  test('page slugs and bare guide names lead to their items, and never shadow an item', () => {
    const aliases = itemAliases(COMPONENTS, GUIDES);
    assert.equal(aliases['text-field'], 'field');
    assert.equal(aliases['radio-group'], 'checkbox');
    assert.equal(aliases.theming, 'guide-theming');
    assert.equal(aliases.react, undefined, 'react is the library item');
    assert.equal(aliases.motion, undefined, 'motion is the library item');
  });
});
