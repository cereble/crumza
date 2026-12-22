import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const tree: ComponentDoc = {
  slug: 'tree',
  name: 'Tree',
  group: 'Navigation',
  summary:
    'Files, outlines and layers: folders that open and close, the WAI-ARIA tree keys, choosing several, renaming in place and dragging to move.',
  examples: [
    {
      description:
        'Click a folder to open it, press F2 to rename, and drag a row onto a folder, or before or after another row, to move it. With <code>aria-multiselectable</code>, Shift and Cmd or Ctrl choose several. There is no React component: React wires the same markup with <code>useBehavior</code>.',
      layout: 'block',
      html: `
<ul class="cz-tree" role="tree" aria-label="Files" aria-multiselectable="true" data-label-rename="Rename {name}" data-label-moved="{name}, moved to {position} of {total}" style="max-inline-size: 280px">
  <li class="cz-tree-item" role="treeitem" aria-expanded="true" tabindex="-1">
    <span class="cz-tree-row">${svg('folder')}<span class="cz-tree-label">src</span></span>
    <ul role="group">
      <li class="cz-tree-item" role="treeitem" aria-selected="true" tabindex="0"><span class="cz-tree-row">${svg('file')}<span class="cz-tree-label">invoices.ts</span><span class="cz-tree-meta" data-tone="warning">M</span></span></li>
      <li class="cz-tree-item" role="treeitem" tabindex="-1"><span class="cz-tree-row">${svg('file')}<span class="cz-tree-label">clients.ts</span></span></li>
    </ul>
  </li>
  <li class="cz-tree-item" role="treeitem" aria-expanded="false" tabindex="-1">
    <span class="cz-tree-row">${svg('folder')}<span class="cz-tree-label">public</span></span>
    <ul role="group">
      <li class="cz-tree-item" role="treeitem" tabindex="-1"><span class="cz-tree-row">${svg('file')}<span class="cz-tree-label">logo.svg</span></span></li>
    </ul>
  </li>
  <li class="cz-tree-item" role="treeitem" tabindex="-1"><span class="cz-tree-row">${svg('file')}<span class="cz-tree-label">package.json</span></span></li>
  <li class="cz-tree-item" role="treeitem" tabindex="-1"><span class="cz-tree-row">${svg('file')}<span class="cz-tree-label">README.md</span></span></li>
</ul>`,
      react: `
import { useRef } from 'react';
import { tree } from './crumza/components/tree';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLUListElement>(null);
  useBehavior(ref, tree);
  return (
    <ul
      ref={ref}
      className="cz-tree"
      role="tree"
      aria-label="Files"
      aria-multiselectable="true"
      data-label-rename="Rename {name}"
      data-label-moved="{name}, moved to {position} of {total}"
      style={{ maxInlineSize: 280 }}
    >
      <li className="cz-tree-item" role="treeitem" aria-expanded="true" tabIndex={-1}>
        <span className="cz-tree-row">
          ${jsx('folder')}
          <span className="cz-tree-label">src</span>
        </span>
        <ul role="group">
          <li className="cz-tree-item" role="treeitem" aria-selected="true" tabIndex={0}>
            <span className="cz-tree-row">
              ${jsx('file')}
              <span className="cz-tree-label">invoices.ts</span>
              <span className="cz-tree-meta" data-tone="warning">
                M
              </span>
            </span>
          </li>
          <li className="cz-tree-item" role="treeitem" tabIndex={-1}>
            <span className="cz-tree-row">
              ${jsx('file')}
              <span className="cz-tree-label">clients.ts</span>
            </span>
          </li>
        </ul>
      </li>
      <li className="cz-tree-item" role="treeitem" aria-expanded="false" tabIndex={-1}>
        <span className="cz-tree-row">
          ${jsx('folder')}
          <span className="cz-tree-label">public</span>
        </span>
        <ul role="group">
          <li className="cz-tree-item" role="treeitem" tabIndex={-1}>
            <span className="cz-tree-row">
              ${jsx('file')}
              <span className="cz-tree-label">logo.svg</span>
            </span>
          </li>
        </ul>
      </li>
      <li className="cz-tree-item" role="treeitem" tabIndex={-1}>
        <span className="cz-tree-row">
          ${jsx('file')}
          <span className="cz-tree-label">package.json</span>
        </span>
      </li>
      <li className="cz-tree-item" role="treeitem" tabIndex={-1}>
        <span className="cz-tree-row">
          ${jsx('file')}
          <span className="cz-tree-label">README.md</span>
        </span>
      </li>
    </ul>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-tree</code>. <code>tree(root)</code> wires one and returns a function that undoes it: a drag in progress ends where it is and its ghost and drop line go, a rename in progress closes, and every attribute and style the behaviour set comes back as it was. In React, <code>useBehavior(ref, tree)</code> from <code>./crumza/lib/react</code> does both for you.',
    'Each item is an <code>li.cz-tree-item</code> with <code>role="treeitem"</code> holding a <code>.cz-tree-row</code>, which holds an icon, the name in a <code>.cz-tree-label</code> and anything after it, such as a <code>.cz-tree-meta</code> note. A folder carries <code>aria-expanded</code> and holds its children in a <code>ul</code> with <code>role="group"</code> after its row. The behaviour sets each item\'s depth (<code>--cz-depth</code>) and <code>aria-level</code>, keeps one item a Tab stop, and hides the group of a closed folder.',
    "Items added later, such as a folder's children loaded as it opens, or items taken away, are laid out again as they change: depths, levels and closed groups.",
    'Every change of the choice fires <code>cz:select</code> on the focused item, bubbling, with <code>{ items, item }</code> (the type <code>TreeSelectDetail</code>): every chosen item, and the one with focus. Enter or a double click on a leaf fires <code>cz:open</code> on it with <code>{ item }</code>.',
    'F2, or <code>cz:rename-request</code> dispatched on an item, opens a field over its name. Enter or leaving the field keeps the new name and fires <code>cz:rename</code> on the item, bubbling and cancelable, with <code>{ item, from, to }</code> (the type <code>TreeRenameDetail</code>); cancel it to keep the old name. Escape leaves the name as it was. Enter and Escape end the rename and go no further, so a dialog, popover or form around the tree stays as it is. Focus goes back to the item, unless the field was left for another control, which keeps it. The field is named by <code>data-label-rename</code> on the tree, with <code>{name}</code> for the name it changes.',
    'A drag, or Alt with Up or Down, fires <code>cz:move</code> on the target item, bubbling and cancelable, with <code>{ items, target, position }</code> (the type <code>TreeMoveDetail</code>): the items that move, the item they land by, and <code>before</code>, <code>after</code> or <code>inside</code>. If nothing cancels it, they move and every row slides to its new place. Cancel it to move them yourself, or not at all. <code>data-no-drag</code> on the tree turns moving off, by pointer and by keys.',
    'A folder held under a dragged row opens after a moment. The folder a drop would go into carries <code>data-drop-into</code>, the dragged items <code>data-dragged</code> and the tree <code>data-dragging</code>, for styles of your own.',
    'Clicking a folder\'s row opens or closes it; with <code>data-toggle="chevron"</code> on the tree, only a click on its chevron does, and a click elsewhere on the row only chooses it.',
    "Buttons in a row's <code>.cz-tree-actions</code>, each a <code>.cz-tree-action</code> with <code>data-action</code> (such as <code>hidden</code> or <code>locked</code>) and <code>aria-pressed</code>, turn on and off without changing the choice: the item gets a <code>data-</code> attribute named after the action, such as <code>data-hidden</code>, and <code>cz:change</code> fires on it with <code>{ item, action, on }</code>.",
  ],
  keyboard: [
    ['Arrow Down or Arrow Up', 'Moves to the next or previous item a reader can see, choosing it.'],
    [
      'Arrow Right',
      'Opens a closed folder, or moves into an open one. On a right-to-left page Arrow Left does this, and Arrow Right the reverse.',
    ],
    ['Arrow Left', 'Closes an open folder, or moves out to the folder that holds the item.'],
    ['Home or End', 'Moves to the first or last item a reader can see.'],
    ['Enter', 'Opens or closes a folder, or opens a leaf (<code>cz:open</code>).'],
    [
      'Space',
      'Chooses the focused item; with Cmd or Ctrl, in a tree with <code>aria-multiselectable</code>, adds it to the choice or takes it out.',
    ],
    ['Shift and an arrow', 'Extends the choice, with <code>aria-multiselectable</code>.'],
    ['Cmd or Ctrl and A', 'Chooses every item a reader can see, with <code>aria-multiselectable</code>.'],
    ['*', 'Opens every folder beside the focused item.'],
    [
      'Typing',
      'Moves to the next item whose name starts with what was typed, spaces and capitals included. A pause of 600 ms starts the word again.',
    ],
    ['F2', 'Renames the focused item in place (<code>cz:rename</code>).'],
    [
      'Alt and Arrow Up or Arrow Down',
      'Moves the focused item before the item above it or after the one below, among its siblings (<code>cz:move</code>), and says the move aloud.',
    ],
    ['Escape', 'Drops a drag where it started, and closes the rename field without renaming.'],
  ],
  accessibility: [
    'The behaviour follows the WAI-ARIA tree pattern: <code>role="tree"</code> on the list, <code>treeitem</code> items, <code>group</code> for each folder\'s children, <code>aria-expanded</code> on folders and <code>aria-level</code> on every item. Give the tree an <code>aria-label</code>.',
    'The choice follows focus. With <code>aria-multiselectable="true"</code> every item carries <code>aria-selected</code>; without it, only the chosen one does.',
    'The tree is one Tab stop: the behaviour moves <code>tabindex="0"</code> to the focused item, and gives an item added later <code>tabindex="-1"</code>.',
    'The rename field is named from <code>data-label-rename</code>, such as <code>data-label-rename="Rename {name}"</code>. A move by the keys is said aloud, politely, with the words of <code>data-label-moved</code>: <code>{name}</code> is the item\'s name, <code>{position}</code> its new place among its siblings counted from 1, and <code>{total}</code> the number of siblings, as in <code>data-label-moved="{name}, moved to {position} of {total}"</code>.',
    'The plate and the drag ghost are hidden from assistive technology.',
  ],
  notes: [
    'The drag ghost is a manual popover, shown in the top layer while the drag lasts, so it stays in view over a dialog or sheet around the tree.',
    'On a touch screen a tap chooses a row and a finger that rests on a row takes it to drag, so a swipe still scrolls the tree.',
    "A drop goes before a leaf from its upper half and after it from its lower half; a folder takes it inside from its middle, and an open folder from its lower quarter too. The drop line starts past the target's indent on the reading side, so it mirrors on a right-to-left page. The maths lives in <code>lib/reorder</code>, which document tabs and the sortable list share.",
    'Dragging a chosen item carries every chosen item, and a folder carries its children.',
    'In React, the behaviour moves item elements itself. Keep the tree in your state, cancel <code>cz:move</code> and <code>cz:rename</code>, and change your state instead, so React draws the new tree. Listen with <code>addEventListener</code> on the ref, since React has no props for <code>cz:*</code> events.',
  ],
  mistakes: [
    'A folder\'s group written inside its <code>.cz-tree-row</code> is not found; put the <code>ul role="group"</code> after the row, straight in the item.',
    'A folder without <code>aria-expanded</code> is a leaf to the behaviour and never opens; write <code>aria-expanded="false"</code> on every closed folder.',
    "Without <code>data-label-rename</code> the rename field has no name, and without <code>data-label-moved</code> a move by the keys is silent; the console warns once for each. Write both on the tree in the page's language.",
    'Several items written with <code>tabindex="0"</code> make several Tab stops until the behaviour runs; write <code>tabindex="0"</code> on the chosen item only, and <code>-1</code> on the rest.',
  ],
};
