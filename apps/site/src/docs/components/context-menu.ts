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
  ],
  props: [
    {
      name: 'items',
      html: '.cz-menu-item',
      values: "(MenuOption or 'gap')[]",
      description: `The menu's rows, as in <a href="/docs/components/menu/">Menu</a>.`,
    },
    {
      name: 'onSelect',
      html: '',
      values: '(detail) => void',
      description: 'Called with the chosen row, as in Menu.',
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
    `Point the area at its menu with <code>data-cz-contextmenu</code>, naming the menu's <code>id</code>, and give the area <code>tabindex="0"</code> so the keyboard can reach it. The menu is a <code>.cz-menu</code> as in Menu; the behaviour makes it a manual popover.`,
    '<code>.cz-context</code> gives the area its look: a tinted panel at least 120 px tall that deepens while it shows focus or its menu is open. Any element can carry <code>data-cz-contextmenu</code>.',
    'While its menu is open the area carries <code>data-open</code>. Choosing a row fires <code>cz:select</code> on the menu, as in Menu.',
    '<code>enhance()</code> wires every <code>[data-cz-contextmenu]</code>. <code>contextMenu(region, menu)</code> wires one area to its menu and returns a function that undoes it.',
  ],
  keyboard: [
    ['Menu or Shift+F10', "Opens the menu near the area's top left corner, with focus on its first row."],
    ['Arrow Down or Arrow Up', 'Moves between the rows, as in Menu.'],
    ['Enter or Space', 'Chooses the focused row and closes the menu.'],
    ['Escape', 'Closes the menu. Focus goes back to the area.'],
  ],
  accessibility: [
    'The area is a focus stop, so the Menu key and Shift+F10 can open the menu from the keyboard. Name the area with <code>aria-label</code>, and say that it has a context menu.',
    'However the menu closes, a choice included, focus that was in it comes back to the area.',
    'The menu has the roles and the keys of <a href="/docs/components/menu/">Menu</a>.',
  ],
  notes: [
    `The menu is a manual popover with its own dismissal: Escape, a press or a wheel outside, resizing the window or leaving it. The browser's own would close it as the button or finger lifts.`,
    'A long press opens it on touch screens; moving the finger more than 10 px first calls it off. Near an edge of the window the menu flips, and grows from the corner that stays by the pointer.',
  ],
};
