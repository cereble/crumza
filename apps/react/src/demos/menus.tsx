import { useRef, useState } from 'react';
import { Button } from '../crumza/components/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuTrigger,
} from '../crumza/components/menu';
import { menubar } from '../crumza/components/menubar';
import { Popover } from '../crumza/components/popover';
import { Toolbar, ToolbarGroup, ToolbarToggle } from '../crumza/components/toolbar';
import { useBehavior } from '../crumza/lib/react';
import type { Demo } from './index.tsx';

// The menu's and the toolbar's React parts beside the plain HTML ones: check and radio rows, submenus, typing to jump,
// toggles, one choice, the More menu, a submenu holding a disclosure of its own, and the menu bar's behaviour wired
// through useBehavior.

function MenuPartsDemo() {
  const [chosen, setChosen] = useState('');
  const [sort, setSort] = useState('name');
  return (
    <div className="row">
      <Popover>
        <MenuTrigger variant="soft" tone="neutral">
          View
        </MenuTrigger>
        <Menu
          aria-label="View"
          onSelect={({ value, checked }) => setChosen(checked === undefined ? value : `${value} ${checked}`)}
        >
          <MenuCheckboxItem value="sidebar" defaultChecked keepOpen>
            Sidebar
          </MenuCheckboxItem>
          <MenuCheckboxItem value="minimap">Minimap</MenuCheckboxItem>
          <MenuSeparator />
          <MenuGroup label="Sort by" value={sort} onValueChange={setSort}>
            <MenuRadioItem value="name">Name</MenuRadioItem>
            <MenuRadioItem value="modified">Date modified</MenuRadioItem>
            <MenuRadioItem value="size">Size</MenuRadioItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuSub label="Export as">
            <MenuItem value="pdf">PDF</MenuItem>
            <MenuItem value="png">PNG image</MenuItem>
          </MenuSub>
          <MenuItem value="delete">Delete</MenuItem>
        </Menu>
      </Popover>
      <output id="menu-parts-value">{chosen}</output>
      <output id="menu-parts-sort">{sort}</output>
    </div>
  );
}

function MenuSubOwnDemo() {
  return (
    <div className="row">
      <Popover>
        <MenuTrigger variant="soft" tone="neutral">
          Share
        </MenuTrigger>
        <Menu aria-label="Share">
          <MenuSub label="Send a copy">
            <MenuItem value="email">By email</MenuItem>
            {/* A disclosure of its own inside the submenu: its toggles are never the submenu's. */}
            <details id="menu-sub-details">
              <summary>More ways</summary>
              <MenuItem value="link">As a link</MenuItem>
            </details>
          </MenuSub>
        </Menu>
      </Popover>
    </div>
  );
}

function MenubarDemo() {
  const bar = useRef<HTMLDivElement>(null);
  useBehavior(bar, menubar);
  return (
    <div className="row">
      <div ref={bar} className="cz-menubar" role="menubar" aria-label="Application">
        <button type="button" className="cz-menubar-item" role="menuitem" popoverTarget="react-mb-file">
          File
        </button>
        <button type="button" className="cz-menubar-item" role="menuitem" popoverTarget="react-mb-edit">
          Edit
        </button>
      </div>
      <div className="cz-popover cz-menu" id="react-mb-file" popover="auto" role="menu" aria-label="File">
        <button type="button" className="cz-menu-item" role="menuitem" data-value="new">
          New file
        </button>
        <button type="button" className="cz-menu-item" role="menuitem" data-value="open">
          Open
        </button>
      </div>
      <div className="cz-popover cz-menu" id="react-mb-edit" popover="auto" role="menu" aria-label="Edit">
        <button type="button" className="cz-menu-item" role="menuitem" data-value="undo">
          Undo
        </button>
        <button type="button" className="cz-menu-item" role="menuitem" data-value="redo">
          Redo
        </button>
      </div>
    </div>
  );
}

function ToolbarPartsDemo() {
  const [changed, setChanged] = useState('');
  const [range, setRange] = useState('day');
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Toolbar
        id="toolbar-format"
        aria-label="Format"
        onPressedChange={({ value, pressed }) => setChanged(`${value} ${pressed}`)}
      >
        <ToolbarToggle value="bold" aria-label="Bold">
          B
        </ToolbarToggle>
        <ToolbarToggle value="italic" aria-label="Italic" defaultPressed>
          I
        </ToolbarToggle>
        <Button variant="ghost" aria-label="Clear" disabled>
          C
        </Button>
        <ToolbarGroup single aria-label="Range" value={range} onValueChange={setRange}>
          <ToolbarToggle value="day">Day</ToolbarToggle>
          <ToolbarToggle value="week">Week</ToolbarToggle>
        </ToolbarGroup>
      </Toolbar>
      <output id="toolbar-parts-value">{changed}</output>
      <Toolbar id="toolbar-overflow" aria-label="Narrow" overflow labels={{ more: 'More' }} style={{ inlineSize: 140 }}>
        {['One', 'Two', 'Three', 'Four', 'Five'].map((name) => (
          <Button key={name} variant="ghost">
            {name}
          </Button>
        ))}
        <ToolbarToggle value="pin">Pin</ToolbarToggle>
      </Toolbar>
    </div>
  );
}

export const demos: readonly Demo[] = [
  { name: 'menu-parts', Demo: MenuPartsDemo },
  { name: 'menu-sub-own', Demo: MenuSubOwnDemo },
  { name: 'menubar', Demo: MenubarDemo },
  { name: 'toolbar-parts', Demo: ToolbarPartsDemo },
];
