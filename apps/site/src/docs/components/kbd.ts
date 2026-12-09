import type { ComponentDoc } from '../types.ts';

export const kbd: ComponentDoc = {
  slug: 'kbd',
  name: 'Kbd',
  group: 'Display',
  summary: 'A key or a shortcut, in mono. Given its key, it presses down on the page while that key is held for real.',
  examples: [
    {
      html: `
<p>Press <kbd class="cz-kbd" data-key="Meta">⌘</kbd> <kbd class="cz-kbd" data-key="k">K</kbd> to search anywhere.</p>`,
      react: `
import { Kbd } from './crumza/components/kbd';

export function Example() {
  return (
    <p>
      Press <Kbd keyName="Meta">⌘</Kbd> <Kbd keyName="k">K</Kbd> to search anywhere.
    </p>
  );
}`,
    },
    {
      title: 'Key names',
      description:
        '<code>data-key</code>, or <code>keyName</code> in React, names the key as <code>KeyboardEvent.key</code> does: <code>ArrowUp</code>, <code>Enter</code>, <code>Escape</code>. Hold one to see it press.',
      html: `
<p>Move with <kbd class="cz-kbd" data-key="ArrowUp">↑</kbd> <kbd class="cz-kbd" data-key="ArrowDown">↓</kbd>, open with <kbd class="cz-kbd" data-key="Enter">Enter</kbd> and close with <kbd class="cz-kbd" data-key="Escape">Esc</kbd>.</p>`,
      react: `
import { Kbd } from './crumza/components/kbd';

export function Example() {
  return (
    <p>
      Move with <Kbd keyName="ArrowUp">↑</Kbd> <Kbd keyName="ArrowDown">↓</Kbd>, open with{' '}
      <Kbd keyName="Enter">Enter</Kbd> and close with <Kbd keyName="Escape">Esc</Kbd>.
    </p>
  );
}`,
    },
  ],
  props: [
    {
      name: 'keyName',
      html: 'data-key',
      values: 'A key name, such as Meta, Escape or k',
      description:
        'The key it stands for, as <code>KeyboardEvent.key</code> names it. While that key is held, this one presses down.',
    },
  ],
  html: [
    '<code>enhance()</code> runs <code>keys()</code> once for the whole page: while a key is held, every <code>.cz-kbd</code> whose <code>data-key</code> names it gets <code>data-pressed</code> and presses down.',
    'Write letters in lower case, as in <code>data-key="k"</code>, which K and Shift+K both press.',
    '<code>keys(root)</code> presses only the keys inside <code>root</code>, the document by default, and returns a function that undoes it.',
  ],
  accessibility: ['A native <code>&lt;kbd&gt;</code> that reads as its text; the press is visual only.'],
  notes: [
    'Letting go of Meta lets go of every key, since macOS sends no keyup for other keys while Meta is held. Leaving the window lets go of them all too.',
    'In React, <code>keyName</code> matches letters in either case, so <code>K</code> and <code>k</code> name the same key.',
    'Under reduced motion a pressed key changes colour without moving.',
  ],
};
