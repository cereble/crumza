import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const toolbar: ComponentDoc = {
  slug: 'toolbar',
  name: 'Toolbar',
  group: 'Actions',
  summary:
    'A row of quiet icon buttons. One plate glides to the button under the pointer or keyboard focus, and one tooltip glides along, naming each.',
  examples: [
    {
      html: `
<div class="cz-toolbar" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-icon-motion="tilt" aria-label="Search" data-tip="Search">${svg('search')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-icon-motion="turn" aria-label="New file" data-tip="New file">${svg('plus')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Share" data-tip="Share">${svg('share')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="More actions" data-tip="More actions">${svg('more')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar>
      <Button variant="ghost" tone="neutral" icon motion="tilt" aria-label="Search" data-tip="Search">
        ${jsx('search')}
      </Button>
      <Button variant="ghost" tone="neutral" icon motion="turn" aria-label="New file" data-tip="New file">
        ${jsx('plus')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Share" data-tip="Share">
        ${jsx('share')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="More actions" data-tip="More actions">
        ${jsx('more')}
      </Button>
    </Toolbar>
  );
}`,
    },
    {
      title: 'Disabled',
      description: 'The plate never lands on a disabled button, and keyboard focus passes it by.',
      html: `
<div class="cz-toolbar" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Copy link" data-tip="Copy link">${svg('copy')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Edit" data-tip="Edit">${svg('edit')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Delete" data-tip="Delete" disabled>${svg('trash')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar>
      <Button variant="ghost" tone="neutral" icon aria-label="Copy link" data-tip="Copy link">
        ${jsx('copy')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Edit" data-tip="Edit">
        ${jsx('edit')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Delete" data-tip="Delete" disabled>
        ${jsx('trash')}
      </Button>
    </Toolbar>
  );
}`,
    },
  ],
  props: [
    {
      name: 'data-tip (Button)',
      html: 'data-tip',
      values: 'A few words',
      description: "The tooltip's words for that button. Name the button with <code>aria-label</code> as well.",
    },
  ],
  html: [
    'Put <code>data-tips</code> on the toolbar: the tooltip behaviour gives every <code>[data-tips]</code> its one tooltip. The React toolbar sets it itself.',
    '<code>toolbar(root)</code> gives one toolbar its plate and returns a function that undoes it; <code>enhance()</code> does this for every <code>.cz-toolbar</code>.',
    'Without script, each button keeps its own hover.',
  ],
  keyboard: [
    ['Tab', 'Moves focus from button to button. The plate lands on the focused one at once, and its tooltip shows.'],
    ['Enter or Space', 'Presses the focused button.'],
    ['Escape', 'Hides the tooltip.'],
  ],
  accessibility: [
    'It adds no role of its own: each button is a stop in the tab order.',
    'Name every icon-only button with <code>aria-label</code>; its icon is hidden from assistive technology.',
    'The tooltip has <code>role="tooltip"</code> and, while it shows, describes its button through <code>aria-describedby</code>.',
    'The pointer can move onto the tooltip and it stays, so it can be read at any zoom.',
    'The plate is hidden from assistive technology.',
  ],
  notes: [
    'The tooltip waits 450 ms on the first hover, then follows from button to button at once, resizing to each name.',
  ],
};
