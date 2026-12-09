import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

// A chevron that turns while the menu is open: the button carries data-open, and .cz-chevron rotates in it.
const chevron = svg('chevron').replace('class="cz-icon"', 'class="cz-icon cz-chevron"');
const chevronJsx = jsx('chevron').replace('className="cz-icon"', 'className="cz-icon cz-chevron"');

export const menu: ComponentDoc = {
  slug: 'menu',
  name: 'Menu',
  group: 'Overlays',
  summary:
    'A short list of actions behind a button. It grows out of its button, the rows settle in one after another, and one plate glides under the pointer or the arrow keys.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="menu-actions" style="anchor-name: --menu-actions">Actions${chevron}</button>
<div class="cz-popover cz-menu" id="menu-actions" popover role="menu" style="position-anchor: --menu-actions">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="rename">${svg('edit')}Rename<span class="cz-menu-hint">⌘R</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="duplicate">${svg('copy')}Duplicate<span class="cz-menu-hint">⌘D</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="share">${svg('share')}Share</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger">${svg('trash')}Delete</button>
</div>`,
      react: `
import { Menu } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        Actions
        ${chevronJsx}
      </PopoverTrigger>
      <Menu
        items={[
          { label: 'Rename', value: 'rename', shortcut: '⌘R', icon: ${jsx('edit')} },
          { label: 'Duplicate', value: 'duplicate', shortcut: '⌘D', icon: ${jsx('copy')} },
          { label: 'Share', value: 'share', icon: ${jsx('share')} },
          'gap',
          { label: 'Delete', value: 'delete', tone: 'danger', icon: ${jsx('trash')} },
        ]}
        onSelect={({ value }) => console.log(value)}
      />
    </Popover>
  );
}`,
    },
    {
      title: 'Rows as children',
      description:
        '<code>MenuItem</code> and <code>MenuGap</code> write the rows by hand, each with its own props. Here the menu hangs from an icon button, named in <code>aria-label</code>.',
      html: `
<button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="More actions" popovertarget="menu-more" style="anchor-name: --menu-more">${svg('more')}</button>
<div class="cz-popover cz-menu" id="menu-more" popover role="menu" style="position-anchor: --menu-more">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="copy-link">${svg('copy')}Copy link</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="move">${svg('folder')}Move to folder</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger">${svg('trash')}Delete</button>
</div>`,
      react: `
import { Menu, MenuGap, MenuItem } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="ghost" tone="neutral" icon aria-label="More actions">
        ${jsx('more')}
      </PopoverTrigger>
      <Menu onSelect={({ value }) => console.log(value)}>
        <MenuItem value="copy-link" icon={${jsx('copy')}}>
          Copy link
        </MenuItem>
        <MenuItem value="move" icon={${jsx('folder')}}>
          Move to folder
        </MenuItem>
        <MenuGap />
        <MenuItem value="delete" tone="danger" icon={${jsx('trash')}}>
          Delete
        </MenuItem>
      </Menu>
    </Popover>
  );
}`,
    },
  ],
  props: [
    {
      name: 'items',
      html: '.cz-menu-item',
      values: "(MenuOption or 'gap')[]",
      description:
        'The rows, with <code>gap</code> between groups. Each option takes <code>label</code>, <code>value</code>, <code>icon</code>, <code>shortcut</code>, <code>tone</code> and <code>disabled</code>. MenuItem children come after them.',
    },
    {
      name: 'onSelect',
      html: '',
      values: '(detail) => void',
      description:
        'Called with the chosen row: its element, its value (or label) and its label, as <code>cz:select</code> carries them.',
    },
    {
      name: 'side, align',
      html: 'position-area',
      values: 'As in Popover',
      fallback: 'below, start',
      description: 'Where it opens by its button. It flips to stay on screen.',
    },
    {
      name: 'value (MenuItem)',
      html: 'data-value',
      values: 'text',
      fallback: 'the label',
      description: 'What <code>onSelect</code> and <code>cz:select</code> report.',
    },
    { name: 'icon (MenuItem)', html: 'svg', values: 'an svg with aria-hidden', description: 'Before the label.' },
    {
      name: 'shortcut (MenuItem)',
      html: '.cz-menu-hint',
      values: 'a key hint, such as ⌘R',
      description: 'At the end of the row. It is left out of the label that is reported.',
    },
    {
      name: 'tone (MenuItem)',
      html: 'data-tone',
      values: 'primary, neutral, danger, success, warning, info',
      description: `A toned row, such as a danger one, takes its tone's colour.`,
    },
    {
      name: 'disabled (MenuItem)',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'It cannot be chosen, and the arrow keys skip it.',
    },
  ],
  html: [
    'The menu is a popover: a <code>.cz-popover.cz-menu</code> with <code>popover</code>, <code>role="menu"</code> and an <code>id</code> that its button names in <code>popovertarget</code>, tied by an anchor name as in <a href="/docs/components/popover/">Popover</a>. Rows are buttons with <code>role="menuitem"</code>; a <code>.cz-menu-gap</code> with <code>role="none"</code> parts the groups.',
    'Choosing a row closes the menu and fires <code>cz:select</code> on it, with <code>{ item, value, label }</code>: the row, its <code>data-value</code> or else its label, and its label without the key hint.',
    '<code>enhance()</code> wires every <code>.cz-menu</code>. <code>menu(root)</code> wires one and returns a function that undoes it.',
  ],
  keyboard: [
    ['Arrow Down', 'Moves to the next row, wrapping round.'],
    ['Arrow Up', 'Moves to the previous row, wrapping round; from the menu itself, to the last row.'],
    ['Home or End', 'Moves to the first or last row.'],
    ['Enter or Space', 'Chooses the focused row and closes the menu.'],
    ['Escape', 'Closes the menu.'],
    ['Tab', 'Closes the menu and moves on.'],
  ],
  accessibility: [
    'The menu has <code>role="menu"</code> and its rows <code>role="menuitem"</code>; in React, Menu and MenuItem set them.',
    'Opening moves focus into the menu: onto the first row when it was opened from the keyboard, onto the menu itself otherwise, so the arrow keys work at once.',
    'An icon-only button that opens a menu needs a name in <code>aria-label</code>.',
    'Focus shows the way hover does: the plate comes to the focused row.',
  ],
  notes: [
    '<code>Menu</code> goes inside a <code>Popover</code>, after its <code>PopoverTrigger</code>, in place of <code>PopoverContent</code>, and takes its <code>side</code> and <code>align</code>. While the menu is open the trigger carries <code>data-open</code>, so a <code>.cz-chevron</code> icon in it turns.',
  ],
};
