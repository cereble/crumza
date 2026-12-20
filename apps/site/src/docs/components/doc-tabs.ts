import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const docTabs: ComponentDoc = {
  slug: 'doc-tabs',
  name: 'Document tabs',
  group: 'Navigation',
  summary:
    'The open documents above an editor: choose one, close it, drag it to a new place, and see which ones have changes.',
  examples: [
    {
      description:
        "The chosen tab takes the page's tone and the plate glides to it; its panel, named by <code>aria-controls</code>, shows. Drag a tab along the strip and the others part for it. <code>data-edited</code> shows a dot in place of the close mark until you reach for it. There is no React component: React wires the same markup with <code>useBehavior</code>.",
      layout: 'block',
      html: `
<div>
  <div class="cz-doctabs" role="tablist" aria-label="Open files" data-label-moved="{name}, moved to {position} of {total}">
    <div class="cz-doctab" role="tab" aria-selected="true" tabindex="0" aria-controls="doctabs-invoices">${svg('file')}<span class="cz-doctab-label">invoices.ts</span><span class="cz-doctab-close"></span></div>
    <div class="cz-doctab" role="tab" aria-selected="false" tabindex="-1" aria-controls="doctabs-clients" data-edited>${svg('file')}<span class="cz-doctab-label">clients.ts</span><span class="cz-doctab-close"></span></div>
    <div class="cz-doctab" role="tab" aria-selected="false" tabindex="-1" aria-controls="doctabs-readme">${svg('file')}<span class="cz-doctab-label">README.md</span><span class="cz-doctab-close"></span></div>
  </div>
  <div role="tabpanel" id="doctabs-invoices" aria-label="invoices.ts">Twelve invoices, three of them overdue.</div>
  <div role="tabpanel" id="doctabs-clients" aria-label="clients.ts" hidden>Forty clients, two added this week.</div>
  <div role="tabpanel" id="doctabs-readme" aria-label="README.md" hidden>How to run the project.</div>
</div>`,
      react: `
import { useRef } from 'react';
import { docTabs } from './crumza/components/doc-tabs';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, docTabs);
  return (
    <div>
      <div
        ref={ref}
        className="cz-doctabs"
        role="tablist"
        aria-label="Open files"
        data-label-moved="{name}, moved to {position} of {total}"
      >
        <div className="cz-doctab" role="tab" aria-selected="true" tabIndex={0} aria-controls="doctabs-invoices">
          ${jsx('file')}
          <span className="cz-doctab-label">invoices.ts</span>
          <span className="cz-doctab-close" />
        </div>
        <div className="cz-doctab" role="tab" aria-selected="false" tabIndex={-1} aria-controls="doctabs-clients" data-edited>
          ${jsx('file')}
          <span className="cz-doctab-label">clients.ts</span>
          <span className="cz-doctab-close" />
        </div>
        <div className="cz-doctab" role="tab" aria-selected="false" tabIndex={-1} aria-controls="doctabs-readme">
          ${jsx('file')}
          <span className="cz-doctab-label">README.md</span>
          <span className="cz-doctab-close" />
        </div>
      </div>
      <div role="tabpanel" id="doctabs-invoices" aria-label="invoices.ts">
        Twelve invoices, three of them overdue.
      </div>
      <div role="tabpanel" id="doctabs-clients" aria-label="clients.ts" hidden>
        Forty clients, two added this week.
      </div>
      <div role="tabpanel" id="doctabs-readme" aria-label="README.md" hidden>
        How to run the project.
      </div>
    </div>
  );
}`,
    },
    {
      title: 'At the foot, with a disabled tab',
      description:
        'With <code>data-place="bottom"</code> the chosen tab hangs from the page above it, as a workbook\'s sheets do. A tab with <code>aria-disabled="true"</code> is never chosen, closed or dragged, and the arrow keys pass over it. A tab without a close mark still closes with Delete or a middle click.',
      layout: 'block',
      html: `
<div class="cz-doctabs" role="tablist" aria-label="Sheets" data-place="bottom" data-label-moved="{name}, moved to {position} of {total}">
  <div class="cz-doctab" role="tab" aria-selected="true" tabindex="0" data-value="invoices"><span class="cz-doctab-label">Invoices</span></div>
  <div class="cz-doctab" role="tab" aria-selected="false" tabindex="-1" data-value="clients"><span class="cz-doctab-label">Clients</span></div>
  <div class="cz-doctab" role="tab" aria-selected="false" tabindex="-1" data-value="archive" aria-disabled="true"><span class="cz-doctab-label">Archive</span></div>
  <div class="cz-doctab" role="tab" aria-selected="false" tabindex="-1" data-value="summary"><span class="cz-doctab-label">Summary</span></div>
</div>`,
      react: `
import { useRef } from 'react';
import { docTabs } from './crumza/components/doc-tabs';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, docTabs);
  const sheets = [
    { value: 'invoices', label: 'Invoices' },
    { value: 'clients', label: 'Clients' },
    { value: 'archive', label: 'Archive', disabled: true },
    { value: 'summary', label: 'Summary' },
  ];
  return (
    <div
      ref={ref}
      className="cz-doctabs"
      role="tablist"
      aria-label="Sheets"
      data-place="bottom"
      data-label-moved="{name}, moved to {position} of {total}"
    >
      {sheets.map((sheet, i) => (
        <div
          key={sheet.value}
          className="cz-doctab"
          role="tab"
          aria-selected={i === 0}
          tabIndex={i === 0 ? 0 : -1}
          data-value={sheet.value}
          aria-disabled={sheet.disabled || undefined}
        >
          <span className="cz-doctab-label">{sheet.label}</span>
        </div>
      ))}
    </div>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-doctabs</code>. <code>docTabs(root)</code> wires one and returns a function that undoes it: a drag in progress ends where it is, a tab folding away goes at once, and every attribute and style the behaviour set comes back as it was. In React, <code>useBehavior(ref, docTabs)</code> from <code>./crumza/lib/react</code> does both for you.',
    'Each <code>.cz-doctab</code> is a direct child of the strip, with its name in a <code>.cz-doctab-label</code> and, if it can be closed by pointer, an empty <code>.cz-doctab-close</code> after it. The behaviour gives the strip <code>role="tablist"</code> (unless it has a role), each tab <code>role="tab"</code>, <code>aria-selected</code>, a roving <code>tabindex</code> and <code>aria-keyshortcuts="Delete"</code>, and hides the close mark from assistive technology.',
    'Choosing a tab fires <code>cz:select</code> on it, bubbling, with <code>{ item, value, label }</code> (the type <code>DocTabDetail</code>): the tab, its <code>data-value</code> or else its label, and the text of its <code>.cz-doctab-label</code>. The panel its <code>aria-controls</code> names shows, and the others hide. To choose a tab from a script, dispatch <code>cz:activate</code> on it.',
    'The close mark, a middle click or Delete fires <code>cz:close</code> on the tab, bubbling and cancelable, with the same <code>DocTabDetail</code>. If nothing cancels it, the tab folds away and leaves the page, and a chosen tab hands the choice to the next usable tab, or the one before. Cancel it to ask first, or to remove the tab yourself.',
    'A drag along the strip, or Alt with an arrow key, moves a tab and fires <code>cz:reorder</code> on it, bubbling, with <code>{ item, index }</code> (the type <code>DocTabReorderDetail</code>): the tab and its new place among the tabs, from 0. The tab is already in its new place in the page when the event fires.',
    'A tab added to the strip later is set up as the others are and grows in; one added with <code>aria-selected="true"</code> takes the choice. A tab the page moves is not new and does not grow.',
    '<code>aria-disabled="true"</code> on a tab keeps it out of reach: no press, key, drag, close or <code>cz:activate</code> chooses it, and the plate never rests on it. <code>data-edited</code> shows the edited dot, and <code>data-place="bottom"</code> hangs the tabs from the page above, at the foot of a window. While a tab is dragged, it and the strip carry <code>data-dragging</code>.',
  ],
  keyboard: [
    [
      'Arrow Right or Arrow Left',
      'Chooses the next or previous tab, wrapping round and passing over disabled ones. On a right-to-left page the keys swap, so the left arrow goes on.',
    ],
    ['Home or End', 'Chooses the first or last usable tab.'],
    [
      'Alt and Arrow Right or Arrow Left',
      'Moves the focused tab one place along the strip, mirrored on a right-to-left page, fires <code>cz:reorder</code> and says the move aloud.',
    ],
    ['Delete', 'Closes the focused tab (<code>cz:close</code>).'],
  ],
  accessibility: [
    'The strip is a <code>tablist</code> and each tab a <code>tab</code> with <code>aria-selected</code>; give the strip an <code>aria-label</code>. Only the chosen tab is a Tab stop.',
    'Each tab says it closes with Delete through <code>aria-keyshortcuts</code>. The close mark is hidden from assistive technology, since Delete does the same.',
    'A move by the keys is said aloud, politely, with the words of <code>data-label-moved</code> on the strip. <code>{name}</code> is the tab\'s label, <code>{position}</code> its new place counted from 1, and <code>{total}</code> the number of tabs: <code>data-label-moved="{name}, moved to {position} of {total}"</code>.',
    'A disabled tab keeps <code>aria-disabled="true"</code>, so a screen reader still reads it, dimmed, and says it is unavailable.',
  ],
  notes: [
    'On a touch screen a tap chooses a tab, a swipe scrolls the strip, and a finger that rests on a tab takes it to drag. A wheel turned up and down scrolls the strip sideways, toward its end on a right-to-left page too.',
    "The held tab stays between the two ends of the strip, and a neighbour stands aside once the held tab's middle passes its middle. On a right-to-left page the first tab is on the right and dragging leftwards goes on; the maths lives in <code>lib/reorder</code>, which the sortable list and the tree share.",
    'In React, the behaviour moves and removes tab elements itself. Keep the tabs in your state with a stable <code>key</code> each: cancel <code>cz:close</code> and drop the tab from your state, and on <code>cz:reorder</code> move it in your state too, so the next render agrees with the page. Listen with <code>addEventListener</code> on the ref, since React has no props for <code>cz:*</code> events.',
  ],
  mistakes: [
    'A tab that is not a direct child of <code>.cz-doctabs</code>, such as one inside a wrapper, is not a tab to the behaviour; put every <code>.cz-doctab</code> straight in the strip.',
    "Without <code>data-label-moved</code> on the strip, a move by Alt and an arrow is silent for a screen reader, and the console warns once; write the words in the page's language.",
    'A disabled tab written with <code>disabled</code> stays usable, since a <code>div</code> has no disabled state; write <code>aria-disabled="true"</code>.',
    'A panel named by <code>aria-controls</code> that is not in the page leaves the tab choosing nothing; give every panel the id its tab names.',
    'In React, removing a tab from your state while the behaviour folds it away removes it twice; cancel <code>cz:close</code> and let your state remove it.',
  ],
};
