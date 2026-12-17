import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { itemDocs } from '../../../apps/site/src/docs/markdown.ts';
import type { ComponentDoc } from '../../../apps/site/src/docs/types.ts';
import { bench } from './helpers.ts';

// A docs page as the site keeps it: props with their HTML attributes, keys, and HTML in the text.
const button: ComponentDoc = {
  slug: 'button',
  name: 'Button',
  group: 'Actions',
  summary: 'Starts an action.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="solid">Save</button>`,
      react: `
import { Button } from './crumza/components/button';

export function Example() {
  return <Button>Save</Button>;
}`,
    },
    { title: 'Sizes', html: '<button class="cz-button" data-size="sm">Small</button>', react: '' },
  ],
  props: [
    {
      name: 'variant',
      html: 'data-variant',
      values: 'solid, soft, ghost',
      fallback: 'solid',
      description: 'Ghost in a <a href="/docs/components/toolbar/">toolbar</a>.',
    },
    { name: 'onPress', html: '', values: '<code>(event: Event) =&gt; void</code>' },
  ],
  html: ["<code>setButtonState(button, 'busy')</code> shows a spinner."],
  keyboard: [['Enter or Space', 'Presses it, unless it is <code>aria-busy</code>.']],
};

const { registry, crumza } = bench(itemDocs([button], []));

describe('docs', () => {
  test('a component with props and keys gets its docs, in Markdown, in its built item', () => {
    const { docs } = JSON.parse(readFileSync(join(registry, 'items/button.json'), 'utf8')) as { docs: string };
    assert.match(docs, /^# Button\n\nStarts an action\.\n\n```sh\nnpx crumza add button\n```/);
    assert.match(docs, /```html\n<button type="button" class="cz-button" data-variant="solid">Save<\/button>\n```/);
    assert.doesNotMatch(docs, /Small/, 'one example, the lead one');
    assert.match(
      docs,
      /\| `variant` \| `data-variant` \| solid, soft, ghost \| `solid` \| Ghost in a \[toolbar\]\(https:\/\/crumza\.com\/docs\/components\/toolbar\/\)\. \|/,
    );
    assert.match(docs, /\| `onPress` \| {2}\| `\(event: Event\) => void` \|/);
    assert.match(docs, /- `setButtonState\(button, 'busy'\)` shows a spinner\./);
    assert.match(docs, /\| Enter or Space \| Presses it, unless it is `aria-busy`\. \|/);
  });

  test('view prints the docs first, then what the item holds; --json carries them', async () => {
    const { code, text } = await crumza('view', 'button');
    assert.equal(code, 0, text);
    assert.ok(text.startsWith('# Button\n'), text);
    assert.ok(text.indexOf('Button (component)') > text.indexOf('## Props'), text);
    assert.match(text, /components\/button\.css/);
    const item = JSON.parse((await crumza('view', 'button', '--json')).text) as { docs: string };
    assert.match(item.docs, /^# Button\n/);
  });

  test('an item without docs is viewed as before', async () => {
    const { text } = await crumza('view', 'dialog');
    assert.ok(text.startsWith('Dialog (component)'), text);
  });
});
