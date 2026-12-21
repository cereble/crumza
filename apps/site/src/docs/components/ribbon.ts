import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const ribbon: ComponentDoc = {
  slug: 'ribbon',
  name: 'Ribbon',
  group: 'Actions',
  summary:
    'The tabbed command bar of a document, spreadsheet or slide editor: tabs name panels of grouped commands, a panel slides in from the side you move to, and the ribbon folds to its tabs.',
  examples: [
    {
      layout: 'block',
      description:
        'Each tab names its panel in <code>aria-controls</code>. Fold the ribbon with the button at the end, or a double-click on a tab; folded, a tab opens its panel over the page, and Escape, a command, a click elsewhere or focus moving on closes it. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<div class="cz-ribbon">
  <div class="cz-ribbon-tabs" role="tablist" aria-label="Commands">
    <button type="button" class="cz-ribbon-tab" role="tab" id="rb-tab-home" aria-selected="true" aria-controls="rb-home">Home</button>
    <button type="button" class="cz-ribbon-tab" role="tab" id="rb-tab-insert" aria-selected="false" aria-controls="rb-insert">Insert</button>
    <div class="cz-ribbon-end">
      <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-ribbon-fold aria-pressed="false">Fold</button>
    </div>
  </div>
  <div class="cz-ribbon-panels">
    <div class="cz-ribbon-panel" role="tabpanel" id="rb-home" aria-labelledby="rb-tab-home">
      <div class="cz-ribbon-group" role="group" aria-label="Clipboard">
        <div class="cz-ribbon-items">
          <button type="button" class="cz-ribbon-large">${svg('copy')}<span>Paste</span></button>
          <div class="cz-ribbon-stack">
            <button type="button" class="cz-button" data-variant="ghost" data-size="sm">${svg('trash')}<span>Cut</span></button>
            <button type="button" class="cz-button" data-variant="ghost" data-size="sm">${svg('copy')}<span>Copy</span></button>
          </div>
        </div>
        <span class="cz-ribbon-label">Clipboard</span>
      </div>
      <div class="cz-ribbon-group" role="group" aria-label="Review">
        <div class="cz-ribbon-items">
          <button type="button" class="cz-ribbon-large" aria-pressed="true">${svg('edit')}<span>Track changes</span></button>
        </div>
        <span class="cz-ribbon-label">Review</span>
      </div>
    </div>
    <div class="cz-ribbon-panel" role="tabpanel" id="rb-insert" aria-labelledby="rb-tab-insert" hidden>
      <div class="cz-ribbon-group" role="group" aria-label="Pages">
        <div class="cz-ribbon-items">
          <button type="button" class="cz-ribbon-large">${svg('file')}<span>Page</span></button>
          <button type="button" class="cz-ribbon-large">${svg('folder')}<span>Section</span></button>
        </div>
        <span class="cz-ribbon-label">Pages</span>
      </div>
    </div>
  </div>
</div>`,
      react: `
import { useRef, useState } from 'react';
import { ribbon } from './crumza/components/ribbon';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const [tracking, setTracking] = useState(true);
  useBehavior(ref, ribbon);
  return (
    <div ref={ref} className="cz-ribbon">
      <div className="cz-ribbon-tabs" role="tablist" aria-label="Commands">
        <button type="button" className="cz-ribbon-tab" role="tab" id="rb-tab-home" aria-selected="true" aria-controls="rb-home">
          Home
        </button>
        <button type="button" className="cz-ribbon-tab" role="tab" id="rb-tab-insert" aria-selected="false" aria-controls="rb-insert">
          Insert
        </button>
        <div className="cz-ribbon-end">
          <button type="button" className="cz-button" data-variant="ghost" data-size="sm" data-ribbon-fold aria-pressed="false">
            Fold
          </button>
        </div>
      </div>
      <div className="cz-ribbon-panels">
        <div className="cz-ribbon-panel" role="tabpanel" id="rb-home" aria-labelledby="rb-tab-home">
          <div className="cz-ribbon-group" role="group" aria-label="Review">
            <div className="cz-ribbon-items">
              <button type="button" className="cz-ribbon-large" aria-pressed={tracking} onClick={() => setTracking(!tracking)}>
                ${jsx('edit')}
                <span>Track changes</span>
              </button>
            </div>
            <span className="cz-ribbon-label">Review</span>
          </div>
        </div>
        <div className="cz-ribbon-panel" role="tabpanel" id="rb-insert" aria-labelledby="rb-tab-insert" hidden>
          <div className="cz-ribbon-group" role="group" aria-label="Pages">
            <div className="cz-ribbon-items">
              <button type="button" className="cz-ribbon-large">
                ${jsx('file')}
                <span>Page</span>
              </button>
            </div>
            <span className="cz-ribbon-label">Pages</span>
          </div>
        </div>
      </div>
    </div>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-ribbon</code>. <code>ribbon(root)</code> wires one and returns a function that undoes it, putting back every attribute it wrote: the chosen tab, the hidden panels and the fold.',
    'The <code>.cz-ribbon-tabs</code> hold <code>[role="tab"]</code> buttons, each naming its <code>.cz-ribbon-panel</code> in <code>aria-controls</code>; the panels sit in <code>.cz-ribbon-panels</code>. Write <code>aria-selected="true"</code> on the first tab; the ribbon hides the other panels and makes the tabs one Tab stop.',
    'A panel holds <code>.cz-ribbon-group</code>s, each with its commands in <code>.cz-ribbon-items</code> and its name in <code>.cz-ribbon-label</code> at its foot. A <code>.cz-ribbon-large</code> stacks its icon over its name; a <code>.cz-ribbon-stack</code> puts small buttons two or three to a column. A command that stays on carries <code>aria-pressed</code>, which your code flips, and shows pressed.',
    'Choosing a tab fires <code>cz:change</code> on it, bubbling, with <code>{ item, value }</code>: the tab, and its <code>data-value</code> or else its text.',
    "A button with <code>data-ribbon-fold</code> folds the ribbon to its tabs and back, and the ribbon keeps its <code>aria-pressed</code> in step. Folded, the ribbon carries <code>data-folded</code> (write it to start folded), and while a tab's panel is open over the page, <code>data-peek</code>. A command in that panel closes it; one that opens a menu keeps it, with the menu over it.",
  ],
  keyboard: [
    [
      'Arrow Right or Arrow Left',
      'Chooses the next or previous tab, wrapping round and passing over hidden and disabled tabs; on a right-to-left page the keys swap.',
    ],
    ['Home or End', 'Chooses the first or last tab that is shown and enabled.'],
    ['Enter or Space', "Folded, opens or closes the chosen tab's panel over the page."],
    ['Escape', 'Folded, closes the open panel and puts focus back on its tab.'],
  ],
  accessibility: [
    'The tabs follow the WAI-ARIA tabs pattern: give the strip <code>role="tablist"</code> and a name, each tab <code>role="tab"</code>, each panel <code>role="tabpanel"</code> with <code>aria-labelledby</code> naming its tab. The ribbon keeps <code>aria-selected</code> and the one Tab stop up to date.',
    'The fold button carries its state in <code>aria-pressed</code>. Folded, the chosen tab carries <code>aria-expanded</code>: whether its panel is open over the page.',
    'Give each <code>.cz-ribbon-group</code> <code>role="group"</code> and an <code>aria-label</code>, the same words as its label.',
    'The gliding plate under the tabs is hidden from assistive technology.',
  ],
  mistakes: [
    '<code>cz:change</code> bubbles from the tab, and other parts fire it too; a listener on the window or the page should check that <code>event.target</code> is a tab of its own ribbon.',
    'A tab whose <code>aria-controls</code> names no panel id leaves the old panel showing; give every panel an id.',
    'Folded, a panel stays open only while focus is in the ribbon or in a menu one of its commands opened; a command that moves focus elsewhere closes it, as a menu would.',
    'Toggle commands without <code>aria-pressed</code> look and read as plain buttons; write it, and flip it in your code.',
  ],
};
