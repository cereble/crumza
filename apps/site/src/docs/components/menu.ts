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
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" aria-haspopup="menu" popovertarget="menu-actions" style="anchor-name: --menu-actions">Actions${chevron}</button>
<div class="cz-popover cz-menu" id="menu-actions" popover role="menu" style="position-anchor: --menu-actions">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="rename">${svg('edit')}Rename<span class="cz-menu-hint">⌘R</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="duplicate">${svg('copy')}Duplicate<span class="cz-menu-hint">⌘D</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="share">${svg('share')}Share</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger">${svg('trash')}Delete</button>
</div>`,
      react: `
import { Menu, MenuTrigger } from './crumza/components/menu';
import { Popover } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <MenuTrigger variant="soft" tone="neutral">
        Actions
        ${chevronJsx}
      </MenuTrigger>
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
<button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="More actions" aria-haspopup="menu" popovertarget="menu-more" style="anchor-name: --menu-more">${svg('more')}</button>
<div class="cz-popover cz-menu" id="menu-more" popover role="menu" style="position-anchor: --menu-more">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="copy-link">${svg('copy')}Copy link</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="move">${svg('folder')}Move to folder</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger">${svg('trash')}Delete</button>
</div>`,
      react: `
import { Menu, MenuGap, MenuItem, MenuTrigger } from './crumza/components/menu';
import { Popover } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <MenuTrigger variant="ghost" tone="neutral" icon aria-label="More actions">
        ${jsx('more')}
      </MenuTrigger>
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
        'A <code>.cz-menu-label</code> heads a group of rows, and an <code>&lt;hr class="cz-menu-sep"&gt;</code> draws a line between groups. The keys and typing to jump skip both. In React, <code>MenuLabel</code> and <code>MenuSeparator</code> draw them.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" aria-haspopup="menu" popovertarget="menu-edit" style="anchor-name: --menu-edit">Edit${chevron}</button>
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
import { Menu, MenuItem, MenuLabel, MenuSeparator, MenuTrigger } from './crumza/components/menu';
import { Popover } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <MenuTrigger variant="soft" tone="neutral">
        Edit
        ${chevronJsx}
      </MenuTrigger>
      <Menu aria-label="Edit" onSelect={({ value }) => console.log(value)}>
        <MenuLabel>Clipboard</MenuLabel>
        <MenuItem value="cut" shortcut="⌘X">
          Cut
        </MenuItem>
        <MenuItem value="copy" shortcut="⌘C">
          Copy
        </MenuItem>
        <MenuItem value="paste" shortcut="⌘V">
          Paste
        </MenuItem>
        <MenuSeparator />
        <MenuLabel>Selection</MenuLabel>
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
        'A <code>menuitemcheckbox</code> row flips its <code>aria-checked</code> when chosen; a <code>menuitemradio</code> row turns on and clears the others in its <code>role="group"</code>. The check rows here sit in a group with <code>data-keep-open</code>, so ticking one leaves the menu open; picking a sort closes it. In React, <code>MenuCheckboxItem</code> is a check row and <code>MenuRadioItem</code> a radio row of a <code>MenuGroup</code>; each keeps its own state unless given <code>checked</code> or <code>value</code>, and <code>keepOpen</code> leaves the menu open.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" aria-haspopup="menu" popovertarget="menu-view" style="anchor-name: --menu-view">View${chevron}</button>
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
import { Menu, MenuCheckboxItem, MenuGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from './crumza/components/menu';
import { Popover } from './crumza/components/popover';

export function Example() {
  const [sort, setSort] = useState('name');
  return (
    <Popover>
      <MenuTrigger variant="soft" tone="neutral">
        View
        ${chevronJsx}
      </MenuTrigger>
      <Menu aria-label="View" onSelect={({ value, checked }) => console.log(value, checked)}>
        <MenuGroup label="Show" keepOpen>
          <MenuCheckboxItem value="sidebar" shortcut="⌘B" defaultChecked>
            Sidebar
          </MenuCheckboxItem>
          <MenuCheckboxItem value="minimap">Minimap</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup label="Sort by" value={sort} onValueChange={setSort}>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="modified">Date modified</MenuRadioItem>
          <MenuRadioItem value="size">Size</MenuRadioItem>
        </MenuGroup>
      </Menu>
    </Popover>
  );
}`,
    },
    {
      title: 'Submenus',
      description: `A <code>.cz-menu-sub</code> holds a row and the menu it opens beside it: on hover after a short pause, by a click, or by Enter, Space or Arrow Right. Arrow Left or Escape closes it again. In React, <code>MenuSub</code> takes the row's <code>label</code> and the submenu's rows as children.`,
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" aria-haspopup="menu" popovertarget="menu-file" style="anchor-name: --menu-file">File${chevron}</button>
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
import { Menu, MenuItem, MenuSeparator, MenuSub, MenuTrigger } from './crumza/components/menu';
import { Popover } from './crumza/components/popover';

export function Example() {
  return (
    <Popover>
      <MenuTrigger variant="soft" tone="neutral">
        File
        ${chevronJsx}
      </MenuTrigger>
      <Menu aria-label="File" onSelect={({ value }) => console.log(value)}>
        <MenuItem value="new" shortcut="⌘N">
          New file
        </MenuItem>
        <MenuItem value="open" shortcut="⌘O">
          Open
        </MenuItem>
        <MenuSub label="Export as">
          <MenuItem value="pdf">PDF</MenuItem>
          <MenuItem value="png">PNG image</MenuItem>
          <MenuItem value="csv">CSV</MenuItem>
        </MenuSub>
        <MenuSeparator />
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
      values: "(MenuOption, MenuGroupOption, 'gap' or 'separator')[]",
      description:
        'The rows as data, with <code>gap</code> or <code>separator</code> between groups; child rows come after them. A row takes <code>label</code>, <code>value</code>, <code>icon</code>, <code>shortcut</code>, <code>tone</code> and <code>disabled</code>; <code>type</code> (<code>checkbox</code> or <code>radio</code>) with <code>checked</code> and <code>keepOpen</code> makes it a check or radio row, and <code>submenu</code> (more entries) makes it open a submenu. <code>{ group, items, keepOpen }</code> is a <code>role="group"</code> under the heading <code>group</code>. Rows given as data are controlled: pass the new <code>checked</code> back from <code>onSelect</code>.',
    },
    {
      name: 'onSelect',
      html: 'cz:select',
      values: '(detail) => void',
      description:
        'Called with the chosen row as <code>{ item, value, label, checked }</code> (the type <code>MenuSelectDetail</code>), as <code>cz:select</code> carries it: its element, its value (or label), its label, and for a check or radio row its new state. A choice in a submenu comes here too.',
    },
    {
      name: 'keepOpen',
      html: 'data-keep-open',
      values: 'true, false',
      fallback: 'false',
      description:
        'Choosing a check or radio row leaves the menu open. <code>MenuCheckboxItem</code> and <code>MenuGroup</code> take it too, for one row or one group; a plain row always closes the menu.',
    },
    {
      name: 'side, align',
      html: 'data-side, data-align',
      values: 'As in Popover',
      fallback: 'below, start',
      description:
        'Where it opens by its button. It flips to stay on screen. In plain HTML, <code>data-side="above"</code> and <code>data-align="center"</code> or <code>data-align="end"</code> on the menu, as on a popover.',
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
    {
      name: 'checked, defaultChecked, onCheckedChange (MenuCheckboxItem)',
      html: 'role="menuitemcheckbox", aria-checked',
      values: 'true, false; (checked) => void',
      fallback: 'false',
      description:
        'A check row. It keeps its own state from <code>defaultChecked</code>, or follows <code>checked</code> when the parent keeps it, and calls <code>onCheckedChange</code> with the new state when chosen.',
    },
    {
      name: 'label, value, defaultValue, onValueChange (MenuGroup)',
      html: 'role="group", aria-label, .cz-menu-label',
      values: 'text; (value) => void',
      description:
        'Rows that belong together, under the heading <code>label</code>, which also names the group. Its <code>MenuRadioItem</code> rows are one choice: the one whose <code>value</code> matches is on, and choosing another calls <code>onValueChange</code>.',
    },
    {
      name: 'value (MenuRadioItem)',
      html: 'role="menuitemradio", data-value',
      values: 'text',
      description: 'A radio row of its MenuGroup: on while the group holds this value. Required.',
    },
    {
      name: 'label, icon, disabled (MenuSub)',
      html: '.cz-menu-sub',
      values: "the row and the submenu's rows as children",
      description:
        "A row that opens a submenu beside it, holding the submenu's rows as children. Other props, such as <code>aria-label</code>, go to the submenu.",
    },
  ],
  html: [
    'The menu is a popover: a <code>.cz-popover.cz-menu</code> with <code>popover</code>, <code>role="menu"</code> and an <code>id</code> that its button names in <code>popovertarget</code>, tied by an anchor name as in <a href="/docs/components/popover/">Popover</a>. While it is open the button carries <code>data-open</code>.',
    'Rows are <code>&lt;button type="button" class="cz-menu-item"&gt;</code> with <code>role="menuitem"</code>, <code>role="menuitemcheckbox"</code> or <code>role="menuitemradio"</code>. Give check and radio rows <code>aria-checked</code>, and put each set of radio rows in a <code>&lt;div role="group"&gt;</code>: picking one clears the others of its group, and a radio row outside any group clears only the other rows outside groups in its menu. A row with <code>disabled</code> or <code>aria-disabled="true"</code> is skipped by the keys and cannot be chosen.',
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
      'Moves to the next row whose label starts with what was typed. A pause of 600 ms starts the word again. Space typed while a word is under way is part of it, so "date m" finds Date modified, and does not choose the row.',
    ],
    [
      'Escape',
      'The browser closes the open submenu, and focus goes back to its row; with no submenu open, it closes the menu.',
    ],
    ['Tab', 'Closes the menu and its submenus, and moves on.'],
  ],
  accessibility: [
    'The menu has <code>role="menu"</code> and its rows <code>role="menuitem"</code>, <code>"menuitemcheckbox"</code> or <code>"menuitemradio"</code>; in React, Menu and its row parts set them.',
    'The button that opens the menu says so with <code>aria-haspopup="menu"</code>; write it on the button, and in React use <code>MenuTrigger</code>, which sets it.',
    'Opening moves focus into the menu: onto the first row when it was opened from the keyboard, onto the menu itself otherwise, so the arrow keys work at once. A submenu opened by the pointer leaves focus where it is.',
    'A row with a submenu carries <code>aria-expanded</code>, true while its submenu is open. Check and radio rows carry <code>aria-checked</code>, which the behaviour keeps up to date.',
    'A label has <code>role="presentation"</code>, so only the eye reads it; give each group and each submenu an <code>aria-label</code>.',
    'An icon-only button that opens a menu needs a name in <code>aria-label</code>.',
    'Focus shows the way hover does: the plate comes to the focused row.',
  ],
  notes: [
    '<code>Menu</code> goes inside a <code>Popover</code>, after its trigger, in place of <code>PopoverContent</code>, and takes its <code>side</code> and <code>align</code>. <code>MenuTrigger</code> is a <code>PopoverTrigger</code> with <code>aria-haspopup="menu"</code>. While the menu is open the trigger carries <code>data-open</code>, so a <code>.cz-chevron</code> icon in it turns.',
    'React draws the same elements, classes and ARIA as the plain markup, and runs the same keys, typing to jump, submenus and <code>data-keep-open</code>: <code>MenuItem</code>, <code>MenuCheckboxItem</code>, <code>MenuGroup</code> with <code>MenuRadioItem</code>, <code>MenuSub</code>, <code>MenuLabel</code>, <code>MenuSeparator</code> and <code>MenuGap</code>, or the same rows as data in <code>items</code>. Check and radio state lives in React; <code>MenuItem</code> always renders <code>role="menuitem"</code>, whatever role it is given.',
    'Submenus open beside their row, on the side where text ends, and flip to the other side when there is no room. On a right-to-left page they open to the left. Where CSS anchor positioning is missing, the behaviour places them by script.',
    'Hovering a row with a submenu opens it after a short pause. While the pointer heads into an open submenu, crossing other rows on the way does not close it. Under a finger hover does nothing; a tap opens the submenu.',
    'When any row has an icon or a check or radio mark, every row keeps that column, so the labels start on one line.',
  ],
  mistakes: [
    `A <code>&lt;div role="menuitem"&gt;</code> takes no focus without a <code>tabindex</code> and never answers Enter or Space, since choosing is the button's own click, and a <code>.cz-menu-item</code> with no row role is skipped by the keys and never chosen; write every row as a <code>&lt;button type="button"&gt;</code> with <code>role="menuitem"</code>, <code>"menuitemcheckbox"</code> or <code>"menuitemradio"</code>.`,
    'Radio rows outside any <code>role="group"</code> are one set, so two sets written without groups act as one; wrap each set in its own <code>&lt;div role="group" aria-label="..."&gt;</code>.',
    'A button that opens a menu without <code>aria-haspopup="menu"</code> is announced as a plain button; write it, or use <code>MenuTrigger</code> in React.',
    'Choosing a check or radio row closes the menu like any other row; to keep it open, put <code>data-keep-open</code> on the row, its group or the menu.',
    'A submenu opens only when its row and its menu are both direct children of one <code>.cz-menu-sub</code>, and a submenu without the <code>popover</code> attribute throws when it should open; also give the row <code>aria-haspopup="menu"</code>, or it shows no chevron.',
    'Without <code>enhance()</code> the menu still opens and closes as a native popover, but the keys, the plate, submenus and <code>cz:select</code> do nothing, check and radio rows never flip, and choosing a row leaves it open; call <code>enhance()</code> once for the page, or <code>menu(root)</code> for one menu.',
  ],
};
