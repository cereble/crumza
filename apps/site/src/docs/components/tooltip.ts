import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const tooltip: ComponentDoc = {
  slug: 'tooltip',
  name: 'Tooltip',
  group: 'Overlays',
  summary:
    'Names an icon. A group shares one tooltip: it waits on the first hover, then glides from item to item and resizes to each name.',
  examples: [
    {
      html: `
<div data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Search" data-tip="Search">${svg('search')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="New file" data-tip="New file">${svg('plus')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Copy" data-tip="Copy">${svg('copy')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Notifications" data-tip="Notifications">${svg('bell')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="More actions" data-tip="More actions">${svg('more')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { TooltipGroup } from './crumza/components/tooltip';

export function Example() {
  return (
    <TooltipGroup>
      <Button variant="ghost" tone="neutral" icon aria-label="Search" data-tip="Search">
        ${jsx('search')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="New file" data-tip="New file">
        ${jsx('plus')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Copy" data-tip="Copy">
        ${jsx('copy')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Notifications" data-tip="Notifications">
        ${jsx('bell')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="More actions" data-tip="More actions">
        ${jsx('more')}
      </Button>
    </TooltipGroup>
  );
}`,
    },
    {
      title: 'In a toolbar',
      description: `A toolbar is a tooltip group already: React's <code>Toolbar</code> sets it up, and in plain HTML the <code>.cz-toolbar</code> takes <code>data-tips</code>.`,
      html: `
<div class="cz-toolbar" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Rename" data-tip="Rename">${svg('edit')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Duplicate" data-tip="Duplicate">${svg('copy')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Share" data-tip="Share">${svg('share')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Delete" data-tip="Delete">${svg('trash')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar>
      <Button variant="ghost" tone="neutral" icon aria-label="Rename" data-tip="Rename">
        ${jsx('edit')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Duplicate" data-tip="Duplicate">
        ${jsx('copy')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Share" data-tip="Share">
        ${jsx('share')}
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Delete" data-tip="Delete">
        ${jsx('trash')}
      </Button>
    </Toolbar>
  );
}`,
    },
    {
      title: 'Avatars',
      description: `Any group of items with <code>data-tip</code> works the same way. React's <code>AvatarGroup</code> is one, and names each face from its <code>name</code>.`,
      html: `
<div class="cz-avatar-group" data-tips>
  <span class="cz-avatar" role="img" aria-label="Asha Rao" data-tip="Asha Rao" style="--cz-index: 0">AR</span>
  <span class="cz-avatar" role="img" aria-label="Mira Kale" data-tip="Mira Kale" style="--cz-index: 1">MK</span>
  <span class="cz-avatar" role="img" aria-label="Jon Silva" data-tip="Jon Silva" style="--cz-index: 2">JS</span>
  <span class="cz-avatar" role="img" aria-label="Dev Iyer" data-tip="Dev Iyer" style="--cz-index: 3">DI</span>
</div>`,
      react: `
import { Avatar, AvatarGroup } from './crumza/components/avatar';

export function Example() {
  return (
    <AvatarGroup>
      <Avatar name="Asha Rao" />
      <Avatar name="Mira Kale" />
      <Avatar name="Jon Silva" />
      <Avatar name="Dev Iyer" />
    </AvatarGroup>
  );
}`,
    },
  ],
  props: [
    {
      name: 'delay',
      html: '',
      values: 'milliseconds',
      fallback: '450',
      description: 'The wait before the first tip shows. After that it follows at once.',
    },
    {
      name: 'side',
      html: 'data-tips="end"',
      values: 'top, end',
      fallback: 'top',
      description:
        'Above the items, or beside them on their inline end, for a rail at the edge of a window. In React, on <code>TooltipGroup</code> and as the third argument of <code>useTooltips</code>.',
    },
    {
      name: 'data-tip',
      html: 'data-tip',
      values: 'a few words',
      description: 'On each item in the group: what its tip says. An item without it shows no tip.',
    },
  ],
  html: [
    `Put <code>data-tips</code> on the element that holds the items, such as a toolbar or a row of buttons, and <code>data-tip</code> on each item. <code>enhance()</code> wires every <code>[data-tips]</code>, so one tip moves between that group's items.`,
    '<code>data-tips="end"</code> puts the tip beside each item, on its inline end, for a rail at the edge of a window; any other value puts it above.',
    "To wire a group by hand, <code>tooltips(host, options)</code> from the motion helpers takes <code>selector</code> (the items, <code>[data-tip]</code> by default), <code>delay</code>, <code>grace</code> (how long the tip stays once the pointer leaves), <code>skip</code> (within this long after hiding, the next tip shows at once), <code>side</code> (<code>top</code>, or <code>end</code> beside the item), <code>describe</code> (whether the item points to the tip with <code>aria-describedby</code>, on by default; never where the tip says what the item's own name says) and <code>text</code> (the words for an item). It returns <code>show(item)</code>, <code>hide()</code> and <code>destroy()</code>. Called again on the same host, it returns the tips it made there, with their first options, until they are destroyed.",
  ],
  keyboard: [
    ['Tab', 'Keyboard focus on an item shows its tip at once.'],
    ['Escape', 'Hides the tip and is used up doing it, so a dialog or menu around the item stays open.'],
  ],
  accessibility: [
    `The tip has <code>role="tooltip"</code>. While it shows, its item points to it with <code>aria-describedby</code>, so it is read as the item's description, unless the tip's words are the item's own name, as in <code>aria-label="Search" data-tip="Search"</code>: then nothing is read twice.`,
    'The tip does not name its item: an icon-only button still needs its own name in <code>aria-label</code>.',
    'The pointer can move onto the tip and it stays, so it can be read at any zoom.',
  ],
  notes: [
    'The tip is one inverted label above its item, placed inside the group. It waits 450 ms on the first hover, then glides on a spring from item to item and resizes to each name. It hides 140 ms after the pointer leaves, and within 300 ms of hiding the next tip shows at once. A press in the group hides it.',
    'In React, <code>TooltipGroup</code> is a <code>&lt;div&gt;</code> with <code>data-tips</code>. <code>useTooltips(ref, delay, side)</code> gives an element of your own the same tip.',
  ],
  mistakes: [
    'A <code>data-tip</code> outside a group shows nothing; put its items in a <code>TooltipGroup</code> or a <code>Toolbar</code>, or in plain HTML inside an element with <code>data-tips</code>.',
    'The tip describes its item but never names it, so an icon-only button with only a <code>data-tip</code> has no name; give it an <code>aria-label</code> too.',
    'From the keyboard, a tip shows only on an item that takes focus, so a disabled button or a <code>&lt;span&gt;</code> never shows its tip to a keyboard user; for a button that is off, use <code>aria-disabled="true"</code>, which looks the same and keeps focus, and ignore its presses yourself.',
    "A <code>title</code> on an item brings the browser's own tooltip over this one; leave it out.",
    'Calling <code>tooltips(host, options)</code> on an element with <code>data-tips</code> that <code>enhance()</code> has wired returns the tips it already made, with their options, not yours; set the options in the markup (<code>data-tips="end"</code>), or wire the group only by hand.',
  ],
};
