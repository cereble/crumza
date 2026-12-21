import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const contextMenu: ComponentDoc = {
  slug: 'context-menu',
  name: 'Context menu',
  group: 'Overlays',
  summary:
    'Actions on an area, opened by a right click, a long press or the Menu key. The menu opens where the pointer is, grows from that point and flips to stay on screen.',
  examples: [
    {
      layout: 'block',
      html: `
<section class="cz-context" data-cz-contextmenu="context-menu-board" tabindex="0" aria-label="Board, with a context menu">Right-click or long-press anywhere here</section>
<div class="cz-popover cz-menu" id="context-menu-board" popover="manual" role="menu">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="copy">${svg('copy')}Copy<span class="cz-menu-hint">⌘C</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="paste">${svg('file')}Paste<span class="cz-menu-hint">⌘V</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="new-card">${svg('plus')}New card</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="clear" data-tone="danger">${svg('trash')}Clear board</button>
</div>`,
      react: `
import { ContextMenu } from './crumza/components/context-menu';

export function Example() {
  return (
    <ContextMenu
      aria-label="Board, with a context menu"
      items={[
        { label: 'Copy', value: 'copy', shortcut: '⌘C', icon: ${jsx('copy')} },
        { label: 'Paste', value: 'paste', shortcut: '⌘V', icon: ${jsx('file')} },
        { label: 'New card', value: 'new-card', icon: ${jsx('plus')} },
        'gap',
        { label: 'Clear board', value: 'clear', tone: 'danger', icon: ${jsx('trash')} },
      ]}
      onSelect={({ value }) => console.log(value)}
    >
      Right-click or long-press anywhere here
    </ContextMenu>
  );
}`,
    },
    {
      title: 'Acting on a choice',
      description:
        '<code>onSelect</code> gets the chosen row, its value included. In plain HTML, <code>cz:select</code> fires on the menu with the same detail.',
      layout: 'block',
      html: `
<section class="cz-context" data-cz-contextmenu="context-menu-cards" tabindex="0" aria-label="Cards, with a context menu">Cards on this board: 3</section>
<div class="cz-popover cz-menu" id="context-menu-cards" popover="manual" role="menu">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="add">${svg('plus')}Add a card</button>
  <div class="cz-menu-gap" role="none"></div>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="clear" data-tone="danger">${svg('trash')}Clear board</button>
</div>`,
      react: `
import { useState } from 'react';
import { ContextMenu } from './crumza/components/context-menu';

export function Example() {
  const [cards, setCards] = useState(3);
  return (
    <ContextMenu
      aria-label="Cards, with a context menu"
      items={[
        { label: 'Add a card', value: 'add', icon: ${jsx('plus')} },
        'gap',
        { label: 'Clear board', value: 'clear', tone: 'danger', icon: ${jsx('trash')} },
      ]}
      onSelect={({ value }) => setCards(value === 'add' ? cards + 1 : 0)}
    >
      Cards on this board: {cards}
    </ContextMenu>
  );
}`,
    },
    {
      title: 'With a submenu',
      description: `The menu takes the same markup as <a href="/docs/components/menu/">Menu</a>, submenus, separators, check and radio rows included. Escape closes an open submenu first. In React, a row in <code>items</code> with <code>submenu</code> opens one, and <code>'separator'</code> draws the line.`,
      layout: 'block',
      html: `
<section class="cz-context" data-cz-contextmenu="context-menu-file" tabindex="0" aria-label="Report, with a context menu">Right-click or long-press the report</section>
<div class="cz-popover cz-menu" id="context-menu-file" popover="manual" role="menu" aria-label="Report">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">${svg('file')}Open</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="rename">${svg('edit')}Rename<span class="cz-menu-hint">F2</span></button>
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu">${svg('share')}Share</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Share">
      <button type="button" class="cz-menu-item" role="menuitem" data-value="copy-link">${svg('copy')}Copy link</button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="invite">${svg('users')}Invite people</button>
    </div>
  </div>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger">${svg('trash')}Delete</button>
</div>`,
      react: `
import { ContextMenu } from './crumza/components/context-menu';

export function Example() {
  return (
    <ContextMenu
      aria-label="Report, with a context menu"
      items={[
        { label: 'Open', value: 'open', icon: ${jsx('file')} },
        { label: 'Rename', value: 'rename', shortcut: 'F2', icon: ${jsx('edit')} },
        {
          label: 'Share',
          icon: ${jsx('share')},
          submenu: [
            { label: 'Copy link', value: 'copy-link', icon: ${jsx('copy')} },
            { label: 'Invite people', value: 'invite', icon: ${jsx('users')} },
          ],
        },
        'separator',
        { label: 'Delete', value: 'delete', tone: 'danger', icon: ${jsx('trash')} },
      ]}
      onSelect={({ value }) => console.log(value)}
    >
      Right-click or long-press the report
    </ContextMenu>
  );
}`,
    },
  ],
  props: [
    {
      name: 'items',
      html: '.cz-menu-item',
      values: "(MenuOption, MenuGroupOption, 'gap' or 'separator')[]",
      description: `The menu's rows, as in <a href="/docs/components/menu/">Menu</a>: check and radio rows, groups and submenus included. Required.`,
    },
    {
      name: 'onSelect',
      html: 'cz:select',
      values: '(detail) => void',
      description:
        'Called with the chosen row as <code>{ item, value, label, checked }</code> (the type <code>MenuSelectDetail</code>), as in Menu.',
    },
    {
      name: 'longPress',
      html: '',
      values: 'milliseconds',
      fallback: '550',
      description: 'How long a touch rests on the area before the menu opens. Plain HTML waits 550 ms.',
    },
  ],
  html: [
    `Point the area at its menu with <code>data-cz-contextmenu</code>, naming the menu's <code>id</code>, and give the area <code>tabindex="0"</code> so the keyboard can reach it. The menu is a <code>.cz-popover.cz-menu</code> with <code>role="menu"</code>, as in Menu; the behaviour makes it a manual popover.`,
    'The menu takes all of the markup of <a href="/docs/components/menu/">Menu</a>: key hints, labels, separators, check and radio rows, <code>data-keep-open</code>, and submenus in a <code>.cz-menu-sub</code>, each with <code>popover</code>.',
    '<code>.cz-context</code> gives the area its look: a tinted panel at least 120 px tall that deepens while it shows focus or its menu is open. Any element can carry <code>data-cz-contextmenu</code>.',
    'While its menu is open the area carries <code>data-open</code>. Choosing a row fires <code>cz:select</code> on the menu, not on the area, with the same detail as in Menu.',
    'Several areas may point at one menu. Each opens it at its own pointer, and when it closes focus goes back to the area that opened it.',
    "An area inside another opens its own menu only. To leave a part of an area to the browser's own menu, such as a text field, stop <code>contextmenu</code> and <code>pointerdown</code> there with <code>stopPropagation()</code>.",
    "<code>enhance()</code> wires every <code>[data-cz-contextmenu]</code>, and every <code>.cz-menu</code> as a menu. <code>contextMenu(region, menu)</code> wires one area to its menu and returns a function that undoes it: a menu it left open closes, and the last area to let go puts back the menu's own <code>popover</code> attribute.",
  ],
  keyboard: [
    [
      'Menu or Shift+F10',
      "With focus on the area or inside it, opens the menu 16 px in from the area's top left corner, with focus on its first row.",
    ],
    [
      'Escape',
      'Closes the open submenu, or the menu when none is open. When the menu closes, focus goes back to the area.',
    ],
    [
      'Other keys',
      'As in <a href="/docs/components/menu/">Menu</a>: the arrows, Home, End, typing, Enter, Space and Tab.',
    ],
  ],
  accessibility: [
    'The area is a focus stop, so the Menu key and Shift+F10 can open the menu from the keyboard. Name the area with <code>aria-label</code>, and say that it has a context menu.',
    'However the menu closes, a choice included, focus that was in it comes back to the area that opened it.',
    'The menu has the roles and the keys of <a href="/docs/components/menu/">Menu</a>.',
  ],
  notes: [
    `The menu is a manual popover with its own dismissal: Escape, a press or a wheel outside, resizing the window or leaving it. The browser's own would close it as the button or finger lifts.`,
    'A long press opens it on touch screens; moving the finger more than 10 px first calls it off, and so does a second finger, so a pinch opens nothing. Near an edge of the window the menu flips, and grows from the corner that stays by the pointer.',
    'In React, ContextMenu takes its rows as <code>items</code>, with the same entries as Menu: check and radio rows, groups under a heading, submenus, <code>gap</code> and <code>separator</code>. Its menu runs the keys of Menu, typing to jump included.',
  ],
  mistakes: [
    'An area that cannot take focus, and holds nothing that can, never hears the Menu key or Shift+F10; give it <code>tabindex="0"</code>.',
    `<code>data-cz-contextmenu</code> naming an <code>id</code> that is not on the page wires nothing, and the browser shows its own menu; name the menu's exact <code>id</code>.`,
    'A <code>cz:select</code> listener on the area hears nothing when the menu sits outside it, since the event fires on the menu; listen on the menu.',
  ],
};
