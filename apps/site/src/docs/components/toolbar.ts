import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const toolbar: ComponentDoc = {
  slug: 'toolbar',
  name: 'Toolbar',
  group: 'Actions',
  summary:
    'A row of quiet controls with one Tab stop: icon buttons, toggles, one-choice groups and split buttons, with a More menu for what does not fit.',
  examples: [
    {
      description:
        'One plate glides to the button under the pointer or keyboard focus, never to a disabled one, and one tooltip names each button. In plain HTML, <code>enhance()</code> also makes the row one Tab stop with arrow keys. In React, <code>Toolbar</code> only glides the plate and runs the tooltips for now; the rest of this page is plain HTML.',
      html: `
<div class="cz-toolbar" aria-label="File" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Search" data-tip="Search">${svg('search')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="New file" data-tip="New file">${svg('plus')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Share" data-tip="Share">${svg('share')}</button>
  <hr class="cz-toolbar-sep" aria-orientation="vertical">
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Delete" data-tip="Delete" disabled>${svg('trash')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar aria-label="File">
      <Button variant="ghost" icon aria-label="Search" data-tip="Search">
        ${jsx('search')}
      </Button>
      <Button variant="ghost" icon aria-label="New file" data-tip="New file">
        ${jsx('plus')}
      </Button>
      <Button variant="ghost" icon aria-label="Share" data-tip="Share">
        ${jsx('share')}
      </Button>
      <hr className="cz-toolbar-sep" aria-orientation="vertical" />
      <Button variant="ghost" icon aria-label="Delete" data-tip="Delete" disabled>
        ${jsx('trash')}
      </Button>
    </Toolbar>
  );
}`,
    },
    {
      title: 'Toggles',
      description:
        'A <code>.cz-button</code> with <code>aria-pressed</code> turns on and off when pressed, keeps a soft fill while on, and fires <code>cz:change</code>. Write <code>aria-pressed="false"</code> on the ones that start off. In React, <code>Toolbar</code> does not toggle yet: keep the state yourself and pass it to <code>aria-pressed</code>.',
      html: `
<div class="cz-toolbar" aria-label="View" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="true" data-value="sidebar" aria-label="Sidebar" data-tip="Sidebar">${svg('sidebar')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="pin" aria-label="Pin" data-tip="Pin">${svg('pin')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" data-value="alerts" aria-label="Notifications" data-tip="Notifications">${svg('bell')}</button>
</div>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  const [sidebar, setSidebar] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [alerts, setAlerts] = useState(false);
  return (
    <Toolbar aria-label="View">
      <Button
        variant="ghost"
        icon
        aria-pressed={sidebar}
        aria-label="Sidebar"
        data-tip="Sidebar"
        onClick={() => setSidebar(!sidebar)}
      >
        ${jsx('sidebar')}
      </Button>
      <Button variant="ghost" icon aria-pressed={pinned} aria-label="Pin" data-tip="Pin" onClick={() => setPinned(!pinned)}>
        ${jsx('pin')}
      </Button>
      <Button
        variant="ghost"
        icon
        aria-pressed={alerts}
        aria-label="Notifications"
        data-tip="Notifications"
        onClick={() => setAlerts(!alerts)}
      >
        ${jsx('bell')}
      </Button>
    </Toolbar>
  );
}`,
    },
    {
      title: 'One choice',
      description:
        "In a <code>.cz-toolbar-group</code> with <code>data-single</code>, exactly one toggle stays pressed and the group's own plate slides to it. Pressing the pressed one does nothing. In React, keep the choice yourself: the pressed fill shows, but no plate slides yet.",
      html: `
<div class="cz-toolbar" aria-label="Calendar" data-tips>
  <div class="cz-toolbar-group" role="group" aria-label="Range" data-single>
    <button type="button" class="cz-button" data-variant="ghost" aria-pressed="true" data-value="day">Day</button>
    <button type="button" class="cz-button" data-variant="ghost" aria-pressed="false" data-value="week">Week</button>
    <button type="button" class="cz-button" data-variant="ghost" aria-pressed="false" data-value="month">Month</button>
  </div>
  <hr class="cz-toolbar-sep" aria-orientation="vertical">
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Previous" data-tip="Previous">${svg('chevron-left')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Next" data-tip="Next">${svg('chevron-right')}</button>
</div>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  const [range, setRange] = useState('day');
  const ranges = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ];
  return (
    <Toolbar aria-label="Calendar">
      <div className="cz-toolbar-group" role="group" aria-label="Range">
        {ranges.map(({ value, label }) => (
          <Button key={value} variant="ghost" aria-pressed={range === value} onClick={() => setRange(value)}>
            {label}
          </Button>
        ))}
      </div>
      <hr className="cz-toolbar-sep" aria-orientation="vertical" />
      <Button variant="ghost" icon aria-label="Previous" data-tip="Previous">
        ${jsx('chevron-left')}
      </Button>
      <Button variant="ghost" icon aria-label="Next" data-tip="Next">
        ${jsx('chevron-right')}
      </Button>
    </Toolbar>
  );
}`,
    },
    {
      title: 'Overflow',
      description:
        'With <code>data-overflow</code>, what does not fit moves into a More menu at the end and comes back as the row grows. Here the row is held to 200 px. React has no overflow yet: put the rarer actions in a <a href="/docs/components/menu/">menu</a> yourself.',
      html: `
<div class="cz-toolbar" aria-label="Document" data-tips data-overflow style="inline-size: 200px">
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Search" data-tip="Search">${svg('search')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="New file" data-tip="New file">${svg('plus')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Copy" data-tip="Copy">${svg('copy')}</button>
  <hr class="cz-toolbar-sep" aria-orientation="vertical">
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-pressed="false" aria-label="Pin" data-tip="Pin">${svg('pin')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Share" data-tip="Share">${svg('share')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-icon aria-label="Delete" data-tip="Delete">${svg('trash')}</button>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Menu } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar aria-label="Document">
      <Button variant="ghost" icon aria-label="Search" data-tip="Search">
        ${jsx('search')}
      </Button>
      <Button variant="ghost" icon aria-label="New file" data-tip="New file">
        ${jsx('plus')}
      </Button>
      <Button variant="ghost" icon aria-label="Copy" data-tip="Copy">
        ${jsx('copy')}
      </Button>
      <Popover>
        <PopoverTrigger variant="ghost" icon aria-label="More" data-tip="More">
          ${jsx('more')}
        </PopoverTrigger>
        <Menu
          items={[
            { label: 'Share', value: 'share', icon: ${jsx('share')} },
            { label: 'Delete', value: 'delete', icon: ${jsx('trash')} },
          ]}
          onSelect={({ value }) => console.log(value)}
        />
      </Popover>
    </Toolbar>
  );
}`,
    },
  ],
  props: [
    {
      name: 'aria-label',
      html: 'aria-label',
      values: 'Text',
      description:
        'Names the toolbar. <code>Toolbar</code> takes the props of a <code>div</code> and has none of its own. It always sets <code>data-tips</code>, so its tips sit above the buttons.',
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-toolbar</code>. <code>toolbar(root)</code> wires one and returns a function that undoes it, taking its More button and menu away too.',
    'A <code>.cz-button</code> with <code>aria-pressed</code> is a toggle. A press flips it and fires <code>cz:change</code> on it, bubbling, with <code>{ item, pressed, value }</code> (the type <code>ToolbarChangeDetail</code>): the button, its new state, and its <code>data-value</code>, or else its <code>aria-label</code>, its <code>data-tip</code> without a key hint such as ⌘B, or its text.',
    'In a <code>.cz-toolbar-group</code> with <code>data-single</code>, a press on another toggle fires one <code>cz:change</code>, for the new choice, with <code>pressed: true</code>. A <code>.cz-toolbar-group</code> without <code>data-single</code> only keeps its buttons together.',
    '<code>data-manual</code> on a toggle leaves it to the app: the toolbar neither flips it nor fires <code>cz:change</code>, so handle its <code>click</code> and set <code>aria-pressed</code> yourself.',
    '<code>data-overflow</code> on the toolbar turns on the More menu. The behaviour adds a <code>.cz-toolbar-more</code> button at the end of the row and the menu at the end of <code>body</code>, and marks each item it moves with <code>data-overflowed</code>, which hides it. Write neither by hand.',
    '<code>&lt;hr class="cz-toolbar-sep"&gt;</code> is a short upright line between controls; in the More menu it becomes a menu separator. <code>.cz-toolbar-spacer</code> takes the free room and pushes what follows to the far end. It needs a toolbar wider than its controls, such as one with <code>data-overflow</code>, which fills its row.',
    '<code>.cz-split-button</code> joins two buttons: the action, and a narrower chevron that opens its menu with <code>popovertarget</code>, as any menu button does. It is styling only, and both halves are stops for the arrow keys.',
    '<code>data-tips</code> on the toolbar gives it one shared tooltip, and <code>data-tip</code> on a button gives the words for that button. The tooltip behaviour reads both; the toolbar reads <code>data-tip</code> only to name menu rows and values. <code>data-tips="end"</code> puts the tip beside the buttons, for a toolbar down the side of a window. <code>npx crumza add toolbar</code> adds the tooltip too.',
  ],
  keyboard: [
    [
      'Arrow Right or Arrow Left',
      'Moves to the next or previous control, wrapping round and skipping disabled and hidden ones. On a right-to-left page the keys swap. A text field or select keeps its own arrows. Plain HTML only for now.',
    ],
    ['Home or End', 'Moves to the first or last control. Plain HTML only for now.'],
    [
      'Tab',
      'Enters the toolbar at the control last used, or the first, and leaves it: the toolbar is one Tab stop. In React each button is its own Tab stop for now.',
    ],
    ['Escape', "Hides the tooltip. This is the tooltip behaviour's key, so it needs <code>data-tips</code>."],
  ],
  accessibility: [
    '<code>enhance()</code> gives the toolbar <code>role="toolbar"</code>, unless it has a role already. Name it with <code>aria-label</code>.',
    'It is one Tab stop: the behaviour sets <code>tabindex="0"</code> on the control last used and <code>tabindex="-1"</code> on the others.',
    'It sets no <code>aria-orientation</code>, so it reads as horizontal, the default for the role, and only the left and right arrows move. Write <code>aria-orientation="vertical"</code> on each <code>hr.cz-toolbar-sep</code>, since it stands upright in the row.',
    'Toggles are native buttons with <code>aria-pressed</code>, which the toolbar keeps up to date; Enter and Space press them. In the More menu a toggle becomes a <code>menuitemcheckbox</code> row, and a one-choice group becomes <code>menuitemradio</code> rows in a <code>role="group"</code>.',
    'Give a <code>.cz-toolbar-group</code> <code>role="group"</code> and an <code>aria-label</code>; the toolbar sets neither.',
    'Name every icon-only button with <code>aria-label</code>. The tooltip has <code>role="tooltip"</code> and describes its button through <code>aria-describedby</code> only while it shows.',
    'The plates are hidden from assistive technology.',
  ],
  notes: [
    'In React, <code>Toolbar</code> draws the row, glides one plate under the pointer and keyboard focus, and runs the tooltips for buttons with <code>data-tip</code>. It sets no role and does no roving focus, toggles, one-choice groups or overflow yet; the examples keep that state in React. Leave <code>role="toolbar"</code> off it until it handles the arrow keys.',
    "The More menu measures the row again whenever the toolbar or one of its items changes size, and once the page's fonts load, never while the menu is open. It moves the toolbar's direct children from the end: a button, a group or a split button goes whole, a separator never ends the row, and a spacer stays.",
    "Each row in the More menu takes its button's name (<code>aria-label</code>, else <code>data-tip</code> without the key hint, else its text), the icon of a plain button, and its disabled state. Choosing a row presses the hidden button, so its own listeners and <code>cz:change</code> run as usual.",
    'The More button is named "More", in English. There is no way to rename it yet.',
    'The tooltip waits 450 ms on the first hover, then follows from button to button at once, resizing to each name. Keyboard focus shows it at once; a tap never does, but a finger resting on a button does.',
  ],
  mistakes: [
    'An icon button with only <code>data-tip</code> has no name, since the tooltip describes it only while it shows; give every icon button an <code>aria-label</code> too.',
    'A toolbar with no <code>aria-label</code> is announced only as "toolbar"; name what it acts on, such as <code>aria-label="Text"</code>.',
    'Plain HTML without <code>enhance()</code> gets no role, no arrow keys, toggles that never change and, with <code>data-overflow</code>, controls cut off at the edge; call <code>enhance()</code> once, or <code>toolbar(root)</code> for one toolbar.',
    'A toggle written without <code>aria-pressed</code> is a plain button that never turns on and fires no <code>cz:change</code>; write <code>aria-pressed="false"</code> on every toggle that starts off.',
    "A text field or select inside the toolbar keeps its arrow keys, and once used it is the toolbar's one Tab stop, so the keyboard cannot reach the other controls again; keep fields outside the toolbar.",
  ],
};
