import type { ComponentDoc } from '../types.ts';

export const menubar: ComponentDoc = {
  slug: 'menubar',
  name: 'Menu bar',
  group: 'Navigation',
  summary:
    'File, Edit, View across the top of a desktop window. Its menus act as one surface: once one is open, moving along the bar morphs it into the next, and the arrows walk the whole bar.',
  examples: [
    {
      layout: 'block',
      description:
        'Each name opens the menu it names in <code>popovertarget</code>. The menus take all of the markup of <a href="/docs/components/menu/">Menu</a>: key hints, separators, check and radio rows and submenus. There is no React component: in React, render the same markup and wire it with <code>useBehavior</code>.',
      html: `
<div class="cz-menubar" role="menubar" aria-label="Application">
  <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="menubar-file">File</button>
  <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="menubar-edit">Edit</button>
  <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="menubar-view">View</button>
</div>
<div class="cz-popover cz-menu" id="menubar-file" popover role="menu" aria-label="File">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="new">New file<span class="cz-menu-hint">⌘N</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">Open<span class="cz-menu-hint">⌘O</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="close">Close window<span class="cz-menu-hint">⌘W</span></button>
</div>
<div class="cz-popover cz-menu" id="menubar-edit" popover role="menu" aria-label="Edit">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="undo">Undo<span class="cz-menu-hint">⌘Z</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="redo">Redo<span class="cz-menu-hint">⇧⌘Z</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="cut">Cut<span class="cz-menu-hint">⌘X</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="copy">Copy<span class="cz-menu-hint">⌘C</span></button>
</div>
<div class="cz-popover cz-menu" id="menubar-view" popover role="menu" aria-label="View">
  <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="true" data-value="sidebar">Sidebar<span class="cz-menu-hint">⌘B</span></button>
  <hr class="cz-menu-sep">
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu">Zoom</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Zoom">
      <button type="button" class="cz-menu-item" role="menuitem" data-value="zoom-in">Zoom in<span class="cz-menu-hint">⌘=</span></button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="zoom-out">Zoom out<span class="cz-menu-hint">⌘−</span></button>
    </div>
  </div>
</div>`,
      react: `
import { useEffect, useRef } from 'react';
import type { MenuSelectDetail } from './crumza/components/menu';
import { menubar } from './crumza/components/menubar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const bar = useRef<HTMLDivElement>(null);
  const menus = useRef<HTMLDivElement>(null);
  useBehavior(bar, menubar);
  // A choice fires cz:select on its menu, and it bubbles: one listener around the menus hears them all.
  useEffect(() => {
    const host = menus.current;
    const onSelect = (event: Event) => console.log((event as CustomEvent<MenuSelectDetail>).detail.value);
    host?.addEventListener('cz:select', onSelect);
    return () => host?.removeEventListener('cz:select', onSelect);
  }, []);
  return (
    <>
      <div ref={bar} className="cz-menubar" role="menubar" aria-label="Application">
        <button type="button" className="cz-menubar-item" role="menuitem" popoverTarget="menubar-file">
          File
        </button>
        <button type="button" className="cz-menubar-item" role="menuitem" popoverTarget="menubar-edit">
          Edit
        </button>
      </div>
      <div ref={menus}>
        <div className="cz-popover cz-menu" id="menubar-file" popover="auto" role="menu" aria-label="File">
          <button type="button" className="cz-menu-item" role="menuitem" data-value="new">
            New file<span className="cz-menu-hint">⌘N</span>
          </button>
          <button type="button" className="cz-menu-item" role="menuitem" data-value="open">
            Open<span className="cz-menu-hint">⌘O</span>
          </button>
        </div>
        <div className="cz-popover cz-menu" id="menubar-edit" popover="auto" role="menu" aria-label="Edit">
          <button type="button" className="cz-menu-item" role="menuitem" data-value="undo">
            Undo<span className="cz-menu-hint">⌘Z</span>
          </button>
          <button type="button" className="cz-menu-item" role="menuitem" data-value="redo">
            Redo<span className="cz-menu-hint">⇧⌘Z</span>
          </button>
        </div>
      </div>
    </>
  );
}`,
    },
  ],
  html: [
    'The bar is a <code>.cz-menubar</code> with <code>role="menubar"</code> and an <code>aria-label</code>. Each name is a <code>&lt;button type="button" class="cz-menubar-item" role="menuitem"&gt;</code> whose <code>popovertarget</code> names its menu, a <code>.cz-popover.cz-menu</code> with <code>popover</code>, <code>role="menu"</code> and that <code>id</code>, written anywhere on the page.',
    'The bar reads no <code>data-*</code> options of its own. Its menus read those of <a href="/docs/components/menu/">Menu</a>, such as <code>data-value</code> and <code>data-keep-open</code>.',
    'A choice fires <code>cz:select</code> on the menu that holds the row, bubbling, with <code>{ item, value, label, checked }</code> (the type <code>MenuSelectDetail</code>), as in Menu. The bar fires no event of its own.',
    'The bar wires each menu, and the submenus in it, as the menu first opens, so the menus work in a React project, where the plain menu behaviour is not installed, and on a page that also runs <code>enhance()</code> over them, which wires each one once.',
    'While a menu moves along the bar, the menu it leaves carries <code>data-instant</code>, so it goes at once, and the one it opens <code>data-morph</code>, while it grows from the old one. The bar sets both; write neither.',
    '<code>enhance()</code> wires every <code>.cz-menubar</code>. <code>menubar(root)</code> wires one and returns a function that undoes it: it closes a menu left open and takes back what it set on the names. In React, <code>useBehavior(ref, menubar)</code> does both for you.',
  ],
  keyboard: [
    [
      'Arrow Right or Arrow Left',
      'On a name, moves to the next or previous one, wrapping round; with a menu open, opens that one in its place. In a menu, does the same unless the row opens or closes a submenu. On a right-to-left page the keys swap.',
    ],
    ['Home or End', 'On a name, moves to the first or last one.'],
    ['Arrow Down, Enter or Space', 'On a name, opens its menu with focus on the first row.'],
    ['Arrow Up', 'On a name, opens its menu with focus on the last row.'],
    ['Escape', 'Closes the open menu, or its open submenu first, and gives focus back to the name.'],
    [
      'Other keys',
      'In a menu, as in <a href="/docs/components/menu/">Menu</a>: the arrows up and down, Home, End, typing to jump, Enter, Space and Tab.',
    ],
  ],
  accessibility: [
    'The bar has <code>role="menubar"</code> and each name <code>role="menuitem"</code>; write both, and name the bar with <code>aria-label</code>.',
    'The bar is one Tab stop: it sets <code>tabindex="0"</code> on the name last used and <code>tabindex="-1"</code> on the others, names added later included.',
    'It gives each name <code>aria-haspopup="menu"</code>, and <code>aria-expanded</code>, true while its menu is open.',
    'Give each menu an <code>aria-label</code>, usually its name in the bar.',
  ],
  notes: [
    'Clicking a name opens its menu, and clicking it again closes it. Once one is open, resting the pointer on another name moves the menu there, morphing its place and size on one spring; a finger only taps. With reduced motion the menu moves at once.',
    'Names and menus added after the bar is wired work like the others: the bar hears every menu it names, whenever it was added.',
    'The menus open below their names, tied by CSS anchor positioning, and are placed by script where the browser has none.',
  ],
  mistakes: [
    'A name whose <code>popovertarget</code> names no <code>id</code> on the page opens nothing; give each menu the exact <code>id</code> its name names.',
    'A menu without the <code>popover</code> attribute throws when the bar opens it; write <code>popover</code> on every menu.',
    'A bar without <code>role="menubar"</code>, or names without <code>role="menuitem"</code>, reads as loose buttons to a screen reader; write both roles.',
    "Names written as <code>.cz-button</code> get the button look and none of the bar's keys; write them as <code>.cz-menubar-item</code>.",
    'In React, a <code>cz:select</code> listener on the bar hears nothing, since the menus sit outside it; listen on an element around the menus, as the example does.',
  ],
};
