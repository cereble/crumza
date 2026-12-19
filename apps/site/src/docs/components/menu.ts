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
    'A list of actions behind a button, as desktop apps draw it: key hints, labels and separators, check and radio rows, submenus, and typing to jump to a row.',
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
    {
      title: 'Labels and separators',
      description:
        'A <code>.cz-menu-label</code> heads a group of rows, and an <code>&lt;hr class="cz-menu-sep"&gt;</code> draws a line between groups. The keys and typing to jump skip both. Menu has no parts for them in React: write the same elements among the <code>MenuItem</code> children.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="menu-edit" style="anchor-name: --menu-edit">Edit${chevron}</button>
<div class="cz-popover cz-menu" id="menu-edit" popover role="menu" aria-label="Edit" style="position-anchor: --menu-edit">
  <div class="cz-menu-label" role="presentation">Clipboard</div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="cut">Cut<span class="cz-menu-hint">⌘X</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="copy">Copy<span class="cz-menu-hint">⌘C</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="paste">Paste<span class="cz-menu-hint">⌘V</span></button>
  <hr class="cz-menu-sep">
  <div class="cz-menu-label" role="presentation">Selection</div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="select-all">Select all<span class="cz-menu-hint">⌘A</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="find">Find<span class="cz-menu-hint">⌘F</span></button>
</div>`,
      react: `
import { Menu, MenuItem } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        Edit
        ${chevronJsx}
      </PopoverTrigger>
      <Menu aria-label="Edit" onSelect={({ value }) => console.log(value)}>
        <div className="cz-menu-label" role="presentation">
          Clipboard
        </div>
        <MenuItem value="cut" shortcut="⌘X">
          Cut
        </MenuItem>
        <MenuItem value="copy" shortcut="⌘C">
          Copy
        </MenuItem>
        <MenuItem value="paste" shortcut="⌘V">
          Paste
        </MenuItem>
        <hr className="cz-menu-sep" />
        <div className="cz-menu-label" role="presentation">
          Selection
        </div>
        <MenuItem value="select-all" shortcut="⌘A">
          Select all
        </MenuItem>
        <MenuItem value="find" shortcut="⌘F">
          Find
        </MenuItem>
      </Menu>
    </Popover>
  );
}`,
    },
    {
      title: 'Check and radio rows',
      description:
        'A <code>menuitemcheckbox</code> row flips its <code>aria-checked</code> when chosen; a <code>menuitemradio</code> row turns on and clears the others in its <code>role="group"</code>. The check rows here sit in a group with <code>data-keep-open</code>, so ticking one leaves the menu open; picking a sort closes it. React has no check or radio rows yet: its version keeps the choices in state and says them in the rows and the label.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="menu-view" style="anchor-name: --menu-view">View${chevron}</button>
<div class="cz-popover cz-menu" id="menu-view" popover role="menu" aria-label="View" style="position-anchor: --menu-view">
  <div role="group" aria-label="Show" data-keep-open>
    <div class="cz-menu-label" role="presentation">Show</div>
    <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="true" data-value="sidebar">Sidebar<span class="cz-menu-hint">⌘B</span></button>
    <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="false" data-value="minimap">Minimap</button>
  </div>
  <hr class="cz-menu-sep">
  <div role="group" aria-label="Sort by">
    <div class="cz-menu-label" role="presentation">Sort by</div>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="true" data-value="name">Name</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="modified">Date modified</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="size">Size</button>
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Menu, MenuItem } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  const [sidebar, setSidebar] = useState(true);
  const [minimap, setMinimap] = useState(false);
  const [sort, setSort] = useState('Name');
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        View
        ${chevronJsx}
      </PopoverTrigger>
      <Menu
        aria-label="View"
        onSelect={({ value, label }) => {
          if (value === 'sidebar') setSidebar(!sidebar);
          else if (value === 'minimap') setMinimap(!minimap);
          else setSort(label);
        }}
      >
        <div className="cz-menu-label" role="presentation">
          Show
        </div>
        <MenuItem value="sidebar" shortcut="⌘B">
          {sidebar ? 'Hide sidebar' : 'Show sidebar'}
        </MenuItem>
        <MenuItem value="minimap">{minimap ? 'Hide minimap' : 'Show minimap'}</MenuItem>
        <hr className="cz-menu-sep" />
        <div className="cz-menu-label" role="presentation">
          Sorted by {sort.toLowerCase()}
        </div>
        <MenuItem value="name">Name</MenuItem>
        <MenuItem value="modified">Date modified</MenuItem>
        <MenuItem value="size">Size</MenuItem>
      </Menu>
    </Popover>
  );
}`,
    },
    {
      title: 'Submenus',
      description: `A <code>.cz-menu-sub</code> holds a row and the menu it opens beside it: on hover after a short pause, by a click, or by Enter, Space or Arrow Right. Arrow Left or Escape closes it again. React has no submenus yet: its version lays the submenu's rows out under a label.`,
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" popovertarget="menu-file" style="anchor-name: --menu-file">File${chevron}</button>
<div class="cz-popover cz-menu" id="menu-file" popover role="menu" aria-label="File" style="position-anchor: --menu-file">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="new">New file<span class="cz-menu-hint">⌘N</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">Open<span class="cz-menu-hint">⌘O</span></button>
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu">Export as</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Export as">
      <button type="button" class="cz-menu-item" role="menuitem" data-value="pdf">PDF</button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="png">PNG image</button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="csv">CSV</button>
    </div>
  </div>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="print">Print<span class="cz-menu-hint">⌘P</span></button>
</div>`,
      react: `
import { Menu, MenuItem } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        File
        ${chevronJsx}
      </PopoverTrigger>
      <Menu aria-label="File" onSelect={({ value }) => console.log(value)}>
        <MenuItem value="new" shortcut="⌘N">
          New file
        </MenuItem>
        <MenuItem value="open" shortcut="⌘O">
          Open
        </MenuItem>
        <hr className="cz-menu-sep" />
        <div className="cz-menu-label" role="presentation">
          Export as
        </div>
        <MenuItem value="pdf">PDF</MenuItem>
        <MenuItem value="png">PNG image</MenuItem>
        <MenuItem value="csv">CSV</MenuItem>
        <hr className="cz-menu-sep" />
        <MenuItem value="print" shortcut="⌘P">
          Print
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
        'The rows, with <code>gap</code> between groups. Each option takes <code>label</code>, <code>value</code>, <code>icon</code>, <code>shortcut</code>, <code>tone</code> and <code>disabled</code>. <code>MenuItem</code> children come after them.',
    },
    {
      name: 'onSelect',
      html: 'cz:select',
      values: '(detail) => void',
      description:
        'Called with the chosen row as <code>{ item, value, label }</code>: its element, its value (or label) and its label. Unlike <code>cz:select</code>, it never carries <code>checked</code>.',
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
      description: 'At the end of the row. It is left out of the reported label and of typing to jump.',
    },
    {
      name: 'tone (MenuItem)',
      html: 'data-tone',
      values: 'primary, neutral, danger, success, warning, info',
      description: `A toned row, such as a danger one, takes its tone's colour.`,
    },
    {
      name: 'disabled (MenuItem)',
      html: 'disabled, aria-disabled="true"',
      values: 'true, false',
      fallback: 'false',
      description: 'It cannot be chosen, and the arrow keys skip it.',
    },
  ],
  html: [
    'The menu is a popover: a <code>.cz-popover.cz-menu</code> with <code>popover</code>, <code>role="menu"</code> and an <code>id</code> that its button names in <code>popovertarget</code>, tied by an anchor name as in <a href="/docs/components/popover/">Popover</a>. While it is open the button carries <code>data-open</code>.',
    'Rows are <code>&lt;button type="button" class="cz-menu-item"&gt;</code> with <code>role="menuitem"</code>, <code>role="menuitemcheckbox"</code> or <code>role="menuitemradio"</code>. Give check and radio rows <code>aria-checked</code>, and put each set of radio rows in a <code>&lt;div role="group"&gt;</code>. A row with <code>disabled</code> or <code>aria-disabled="true"</code> is skipped by the keys and cannot be chosen.',
    'Inside a row, a <code>.cz-menu-hint</code> span at the end holds a key hint, and <code>data-tone</code> colours the row. Between rows, <code>.cz-menu-label</code> (with <code>role="presentation"</code>) is a heading, <code>&lt;hr class="cz-menu-sep"&gt;</code> a line, and <code>.cz-menu-gap</code> (with <code>role="none"</code>) a 4 px gap.',
    'A submenu is a <code>&lt;div class="cz-menu-sub" role="none"&gt;</code> holding a row with <code>aria-haspopup="menu"</code> and, after it, a <code>.cz-popover.cz-menu</code> with <code>popover</code> and <code>role="menu"</code>. The behaviour gives the row <code>aria-expanded</code> and opens the submenu beside it. Submenus can hold submenus.',
    'Choosing a row closes the menu and its submenus, and fires <code>cz:select</code> on the menu that holds the row, with <code>{ item, value, label, checked }</code> (typed <code>MenuSelectDetail</code>): the row, its <code>data-value</code> or else its label, its label without the key hint, and for a check or radio row its new state. The event bubbles, so a listener on the top menu hears choices made in its submenus.',
    'A check or radio row inside an element with <code>data-keep-open</code> (the row itself, its group or the menu) leaves the menu open when chosen. A plain <code>menuitem</code> row always closes it.',
    '<code>enhance()</code> wires every <code>.cz-menu</code>. <code>menu(root)</code> wires one and returns a function that undoes it.',
  ],
  keyboard: [
    ['Arrow Down', 'Moves to the next row, wrapping round; from the menu itself, to the first row.'],
    ['Arrow Up', 'Moves to the previous row, wrapping round; from the menu itself, to the last row.'],
    ['Home or End', 'Moves to the first or last row.'],
    [
      'Arrow Right',
      'On a row with a submenu, opens it and moves to its first row. On a right-to-left page, Arrow Left does this.',
    ],
    ['Arrow Left', 'In a submenu, closes it and goes back to its row. On a right-to-left page, Arrow Right does this.'],
    [
      'Enter or Space',
      'On a row with a submenu, opens it and moves to its first row. On any other row, chooses it and closes the menu, unless <code>data-keep-open</code> keeps a check or radio row open.',
    ],
    [
      'Typing',
      'Moves to the next row whose label starts with what was typed. A pause of 600 ms starts the word again. Space is not part of the word.',
    ],
    [
      'Escape',
      'The browser closes the open submenu, and focus goes back to its row; with no submenu open, it closes the menu.',
    ],
    ['Tab', 'Closes the menu and its submenus, and moves on.'],
  ],
  accessibility: [
    'The menu has <code>role="menu"</code> and its rows <code>role="menuitem"</code>, <code>"menuitemcheckbox"</code> or <code>"menuitemradio"</code>; in React, Menu and MenuItem set them.',
    'Opening moves focus into the menu: onto the first row when it was opened from the keyboard, onto the menu itself otherwise, so the arrow keys work at once. A submenu opened by the pointer leaves focus where it is.',
    'A row with a submenu carries <code>aria-expanded</code>, true while its submenu is open. Check and radio rows carry <code>aria-checked</code>, which the behaviour keeps up to date.',
    'A label has <code>role="presentation"</code>, so only the eye reads it; give each group and each submenu an <code>aria-label</code>.',
    'An icon-only button that opens a menu needs a name in <code>aria-label</code>.',
    'Focus shows the way hover does: the plate comes to the focused row.',
  ],
  notes: [
    '<code>Menu</code> goes inside a <code>Popover</code>, after its <code>PopoverTrigger</code>, in place of <code>PopoverContent</code>, and takes its <code>side</code> and <code>align</code>. While the menu is open the trigger carries <code>data-open</code>, so a <code>.cz-chevron</code> icon in it turns.',
    'In React, Menu has no submenus, check rows, radio rows or typing to jump yet, and its keys are Arrow Down, Arrow Up, Home, End and Tab. A React project does not get the plain HTML behaviour, so those parts work only on plain HTML pages for now. <code>MenuItem</code> always renders <code>role="menuitem"</code>, whatever role it is given. Labels and separators do work in React, as plain elements among the <code>MenuItem</code> children.',
    'Submenus open beside their row, on the side where text ends, and flip to the other side when there is no room. On a right-to-left page they open to the left. Where CSS anchor positioning is missing, the behaviour places them by script.',
    'Hovering a row with a submenu opens it after a short pause. While the pointer heads into an open submenu, crossing other rows on the way does not close it. Under a finger hover does nothing; a tap opens the submenu.',
    'When any row has an icon or a check or radio mark, every row keeps that column, so the labels start on one line.',
  ],
  mistakes: [
    `A <code>&lt;div role="menuitem"&gt;</code> takes no focus without a <code>tabindex</code> and never answers Enter or Space, since choosing is the button's own click, and a <code>.cz-menu-item</code> with no row role is skipped by the keys and never chosen; write every row as a <code>&lt;button type="button"&gt;</code> with <code>role="menuitem"</code>, <code>"menuitemcheckbox"</code> or <code>"menuitemradio"</code>.`,
    'A radio row outside a <code>role="group"</code> clears every other radio row in its menu when picked, so two sets written without groups act as one; wrap each set in its own <code>&lt;div role="group" aria-label="..."&gt;</code>.',
    'Choosing a check or radio row closes the menu like any other row; to keep it open, put <code>data-keep-open</code> on the row, its group or the menu.',
    'A submenu opens only when its row and its menu are both direct children of one <code>.cz-menu-sub</code>, and a submenu without the <code>popover</code> attribute throws when it should open; also give the row <code>aria-haspopup="menu"</code>, or it shows no chevron.',
    'Without <code>enhance()</code> the menu still opens and closes as a native popover, but the keys, the plate, submenus and <code>cz:select</code> do nothing, check and radio rows never flip, and choosing a row leaves it open; call <code>enhance()</code> once for the page, or <code>menu(root)</code> for one menu.',
  ],
};
