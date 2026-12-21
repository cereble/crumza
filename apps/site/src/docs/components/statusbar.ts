import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const statusbar: ComponentDoc = {
  slug: 'statusbar',
  name: 'Status bar',
  group: 'Navigation',
  summary:
    'The thin strip at the foot of a window: small words and quiet buttons, one plate gliding under the pointer, and values that roll when they change.',
  examples: [
    {
      layout: 'block',
      description:
        'Items that do something are buttons; the rest are spans. Mark an item with <code>data-roll</code> and it rolls to its new value however the app changes its text. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<footer class="cz-statusbar">
  <div class="cz-statusbar-start">
    <button type="button" class="cz-status-item">${svg('folder')}main</button>
    <span class="cz-status-item" data-roll>2 changes</span>
  </div>
  <div class="cz-statusbar-end">
    <button type="button" class="cz-status-item" data-roll>Ln 12, Col 18</button>
    <button type="button" class="cz-status-item">Spaces: 2</button>
    <button type="button" class="cz-status-item">UTF-8</button>
  </div>
</footer>`,
      react: `
import { useEffect, useRef, useState } from 'react';
import { statusbar } from './crumza/components/statusbar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [changes, setChanges] = useState(2);
  useBehavior(ref, statusbar);
  // A rolling item's words are set from an effect: the roll swaps its children, which React must not own.
  useEffect(() => {
    if (count.current) count.current.textContent = \`\${changes} changes\`;
  }, [changes]);
  return (
    <footer ref={ref} className="cz-statusbar">
      <div className="cz-statusbar-start">
        <button type="button" className="cz-status-item">
          ${jsx('folder')}
          main
        </button>
        <span ref={count} className="cz-status-item" data-roll="" />
      </div>
      <div className="cz-statusbar-end">
        <button type="button" className="cz-status-item" onClick={() => setChanges(changes + 1)}>
          Save
        </button>
        <button type="button" className="cz-status-item">
          UTF-8
        </button>
      </div>
    </footer>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-statusbar</code>. <code>statusbar(root)</code> wires one and returns a function that undoes it: the plate goes, and so do the marks a roll left on its items.',
    '<code>.cz-statusbar-start</code> and <code>.cz-statusbar-end</code> hold the items at the start and the end of the bar. Each item is a <code>.cz-status-item</code>: a <code>button</code> when it does something, a <code>span</code> when it only tells.',
    '<code>data-roll</code> on an item rolls it to its new words whenever its text changes, by whatever means. While it rolls it carries <code>data-value</code>, the words it is rolling to.',
    '<code>data-tone</code> on an item colours it, for a count of problems or a state worth seeing.',
  ],
  keyboard: [['Tab', 'Moves through the buttons; Enter or Space presses one.']],
  accessibility: [
    'Only buttons take focus; spans are read in place. Give an icon-only item an <code>aria-label</code>.',
    'The bar is not a live region: a value that people must hear as it changes, such as a save that failed, belongs in its own <code>role="status"</code> element, or in a toast.',
    'The plate is hidden from assistive technology, and only the new words of a roll are read.',
  ],
  notes: [
    'In React, render the markup and wire it with <code>useBehavior(ref, statusbar)</code>. Render a <code>data-roll</code> item empty and set its words from an effect, as the example does: a roll swaps the item’s children, so React must not own them.',
    'The plate follows a mouse or a pen, never a finger: a pressed item takes the wash itself. On a touch screen every button reaches 44 px each way.',
    'A roll slides numbers digit by digit when the new value has the same shape, and the whole value otherwise.',
  ],
  mistakes: [
    'An item that acts written as a <code>span</code> cannot be reached by the keyboard; make it a <code>button</code>.',
    'Status words written in capitals or bold break the house look; write them in sentence case at the bar’s own size.',
    'In React, a <code>data-roll</code> item with its words as JSX children stops updating after its first roll, since the roll replaced the nodes React writes to; render it empty and set its words from an effect.',
  ],
};
