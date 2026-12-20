import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const activityBar: ComponentDoc = {
  slug: 'activity-bar',
  name: 'Activity bar',
  group: 'Navigation',
  summary:
    'The rail of views at the edge of a desktop app, such as files, search and changes: one view chosen at a time, its plate gliding between them, and choosing it again folds its pane away.',
  examples: [
    {
      description:
        'Each view is a <code>.cz-activity</code> button with <code>aria-pressed</code>; the chosen one is <code>true</code>. Buttons with <code>data-action</code>, such as settings, act and never stay pressed. There is no React component: React wires the same markup with <code>useBehavior</code>.',
      layout: 'row',
      html: `
<nav class="cz-activitybar" aria-label="Views" data-tips="end" style="block-size: 260px">
  <button type="button" class="cz-activity" aria-pressed="true" aria-label="Files" data-tip="Files" data-value="files">${svg('file')}</button>
  <button type="button" class="cz-activity" aria-pressed="false" aria-label="Search" data-tip="Search" data-value="search">${svg('search')}</button>
  <button type="button" class="cz-activity" aria-pressed="false" aria-label="People" data-tip="People" data-value="people">${svg('users')}<span class="cz-count">3</span></button>
  <div class="cz-activitybar-end">
    <button type="button" class="cz-activity" data-action aria-label="Settings" data-tip="Settings">${svg('settings')}</button>
  </div>
</nav>`,
      react: `
import { useEffect, useRef } from 'react';
import { type ActivityDetail, activityBar } from './crumza/components/activity-bar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  useBehavior(ref, activityBar);
  // The bar says which view is chosen with cz:change.
  useEffect(() => {
    const bar = ref.current;
    const change = (event: Event): void => console.log((event as CustomEvent<ActivityDetail>).detail.value);
    bar?.addEventListener('cz:change', change);
    return () => bar?.removeEventListener('cz:change', change);
  }, []);
  return (
    <nav ref={ref} className="cz-activitybar" aria-label="Views" data-tips="end" style={{ blockSize: 260 }}>
      <button type="button" className="cz-activity" aria-pressed="true" aria-label="Files" data-tip="Files" data-value="files">
        ${jsx('file')}
      </button>
      <button type="button" className="cz-activity" aria-pressed="false" aria-label="Search" data-tip="Search" data-value="search">
        ${jsx('search')}
      </button>
      <button type="button" className="cz-activity" aria-pressed="false" aria-label="People" data-tip="People" data-value="people">
        ${jsx('users')}
        <span className="cz-count">3</span>
      </button>
      <div className="cz-activitybar-end">
        <button type="button" className="cz-activity" data-action aria-label="Settings" data-tip="Settings">
          ${jsx('settings')}
        </button>
      </div>
    </nav>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-activitybar</code>. <code>activityBar(root)</code>, from <code>./crumza/components/activity-bar.js</code>, wires one and returns a function that undoes it, putting back every attribute it set. In React, pass <code>activityBar</code> to <code>useBehavior(ref, activityBar)</code> from <code>./crumza/lib/react</code>, with the ref on the <code>.cz-activitybar</code>, and listen for <code>cz:change</code> on that element in an effect.',
    'A press on a view chooses it: its <code>aria-pressed</code> turns <code>true</code>, the others turn <code>false</code>, and the plate glides to it. A view written without <code>aria-pressed</code> starts off. Views added later work too.',
    'A button with <code>data-action</code> is an action, not a view: it is never pressed, and the bar leaves its click to you.',
    'With <code>data-controls="pane-id"</code> on the bar, choosing the open view again folds that pane of a <a href="/docs/components/split/">split view</a> away, and choosing any view opens it again: the bar asks with a <code>cz:pane</code> event on the document, with <code>{ id, collapsed }</code> (the split\'s <code>PaneRequest</code>).',
    "Every change fires <code>cz:change</code> on the bar, with <code>{ item, value }</code> (the type <code>ActivityDetail</code>): the chosen view and its <code>data-value</code>, else its <code>aria-label</code>; both are <code>null</code> when the open view's pane folded away.",
    '<code>.cz-activitybar-end</code> holds the buttons that sit at the foot of the bar. A <code>.cz-count</code> in a view shows a small number. <code>data-tips="end"</code> on the bar names each button in a tooltip beside it, from its <code>data-tip</code>.',
  ],
  keyboard: [
    ['Tab', 'Reaches each button in the bar, in order.'],
    [
      'Arrow Down or Arrow Up',
      'Moves focus to the next or previous button, wrapping round and skipping disabled ones.',
    ],
    ['Home or End', 'Moves focus to the first or last button.'],
    ['Enter or Space', 'Chooses the focused view, or presses the focused action.'],
    ['Escape', "Hides the tooltip. This is the tooltip behaviour's key, so it needs <code>data-tips</code>."],
  ],
  accessibility: [
    'Make the bar a <code>&lt;nav&gt;</code> named with <code>aria-label</code>, such as Views.',
    'Views are toggle buttons with <code>aria-pressed</code>, which the bar keeps up to date; actions carry no pressed state. Name every icon-only button with <code>aria-label</code>.',
    'The tooltips describe a button only where their words differ from its name, so nothing is read twice.',
  ],
  notes: [
    'The bar is drawn for the inline start of a window, a column of square buttons. Keys move focus without choosing, so a view changes only when it is pressed.',
    '<code>npx crumza add activity-bar</code> brings the split view, the tooltip and the count along.',
  ],
  mistakes: [
    'An action button without <code>data-action</code>, such as settings, is taken for a view and stays pressed; mark it with <code>data-action</code>.',
    "A <code>data-controls</code> naming no pane of a split view folds nothing; give it the pane's <code>id</code>.",
    'In React, a ref on a wrapper instead of the <code>.cz-activitybar</code> itself wires nothing; put the ref on the element with the class.',
  ],
};
