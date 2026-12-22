import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const command: ComponentDoc = {
  slug: 'command',
  name: 'Command palette',
  group: 'Overlays',
  summary:
    'Searches everything from one box. ⌘K or Ctrl+K opens it anywhere; it grows out of what opened it, the box resizes on a spring as you type, and one plate follows the arrow keys and the pointer.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="command-palette" command="show-modal">${svg('search')}Search</button>
<dialog class="cz-command" id="command-palette" aria-label="Command palette">
  <div class="cz-command-search">
    ${svg('search')}
    <input type="text" placeholder="Search pages, people and actions" aria-label="Search" autocomplete="off">
    <kbd class="cz-kbd">Esc</kbd>
  </div>
  <div class="cz-command-list" role="listbox" aria-label="Results">
    <div class="cz-command-group" role="group" aria-labelledby="command-pages">
      <div class="cz-command-heading" id="command-pages">Pages</div>
      <div class="cz-command-item" data-value="invoices" data-keywords="billing payments">${svg('file')}Invoices<span class="cz-menu-hint">G I</span></div>
      <div class="cz-command-item" data-value="projects" data-keywords="boards work">${svg('folder')}Projects<span class="cz-menu-hint">G P</span></div>
      <div class="cz-command-item" data-value="members" data-keywords="people team">${svg('users')}Members<span class="cz-menu-hint">G M</span></div>
    </div>
    <div class="cz-command-group" role="group" aria-labelledby="command-actions">
      <div class="cz-command-heading" id="command-actions">Actions</div>
      <div class="cz-command-item" data-value="new-project" data-keywords="create add">${svg('plus')}New project</div>
      <div class="cz-command-item" data-value="invite" data-keywords="add member people">${svg('user')}Invite a member</div>
      <div class="cz-command-item" data-value="settings" data-keywords="preferences account">${svg('settings')}Open settings</div>
    </div>
    <div class="cz-command-empty" aria-hidden="true" hidden>Nothing matches. Try another word.</div>
  </div>
  <div class="cz-command-foot">
    <span><kbd class="cz-kbd">↑</kbd><kbd class="cz-kbd">↓</kbd>to move</span>
    <span><kbd class="cz-kbd">↵</kbd>to open</span>
    <span><kbd class="cz-kbd">Esc</kbd>to close</span>
  </div>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Command, type CommandGroup } from './crumza/components/command';

const GROUPS: readonly CommandGroup[] = [
  {
    heading: 'Pages',
    items: [
      {
        value: 'invoices',
        label: 'Invoices',
        keywords: 'billing payments',
        hint: 'G I',
        icon: ${jsx('file')},
      },
      {
        value: 'projects',
        label: 'Projects',
        keywords: 'boards work',
        hint: 'G P',
        icon: ${jsx('folder')},
      },
      {
        value: 'members',
        label: 'Members',
        keywords: 'people team',
        hint: 'G M',
        icon: ${jsx('users')},
      },
    ],
  },
  {
    heading: 'Actions',
    items: [
      {
        value: 'new-project',
        label: 'New project',
        keywords: 'create add',
        icon: ${jsx('plus')},
      },
      {
        value: 'invite',
        label: 'Invite a member',
        keywords: 'add member people',
        icon: ${jsx('user')},
      },
      {
        value: 'settings',
        label: 'Open settings',
        keywords: 'preferences account',
        icon: ${jsx('settings')},
      },
    ],
  },
];

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        ${jsx('search')}
        Search
      </Button>
      <Command
        items={GROUPS}
        labels={{
          title: 'Command palette',
          search: 'Search',
          placeholder: 'Search pages, people and actions',
          results: 'Results',
          empty: 'Nothing matches. Try another word.',
          escape: 'Esc',
          move: 'to move',
          open: 'to open',
          close: 'to close',
        }}
        open={open}
        onOpenChange={setOpen}
        onSelect={(item) => console.log(item.value)}
      />
    </>
  );
}`,
    },
    {
      title: 'People',
      description:
        'An avatar can stand in for the icon, and keywords hold what people search by, such as a team: type <code>finance</code> to find Mira.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="command-team" command="show-modal">${svg('users')}Find a person</button>
<dialog class="cz-command" id="command-team" aria-label="Command palette">
  <div class="cz-command-search">
    ${svg('search')}
    <input type="text" placeholder="Search pages, people and actions" aria-label="Search" autocomplete="off">
    <kbd class="cz-kbd">Esc</kbd>
  </div>
  <div class="cz-command-list" role="listbox" aria-label="Results">
    <div class="cz-command-group" role="group" aria-labelledby="command-team-people">
      <div class="cz-command-heading" id="command-team-people">People</div>
      <div class="cz-command-item" data-value="asha" data-keywords="design"><span class="cz-avatar" data-size="xs" aria-hidden="true">A</span>Asha Rao</div>
      <div class="cz-command-item" data-value="mira" data-keywords="finance"><span class="cz-avatar" data-size="xs" aria-hidden="true">M</span>Mira Kale</div>
      <div class="cz-command-item" data-value="jon" data-keywords="sales"><span class="cz-avatar" data-size="xs" aria-hidden="true">J</span>Jon Silva</div>
      <div class="cz-command-item" data-value="dev" data-keywords="engineering"><span class="cz-avatar" data-size="xs" aria-hidden="true">D</span>Dev Iyer</div>
    </div>
    <div class="cz-command-empty" aria-hidden="true" hidden>Nothing matches. Try another word.</div>
  </div>
  <div class="cz-command-foot">
    <span><kbd class="cz-kbd">↑</kbd><kbd class="cz-kbd">↓</kbd>to move</span>
    <span><kbd class="cz-kbd">↵</kbd>to open</span>
    <span><kbd class="cz-kbd">Esc</kbd>to close</span>
  </div>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Command, type CommandGroup } from './crumza/components/command';

const avatar = (initial: string) => (
  <span className="cz-avatar" data-size="xs" aria-hidden="true">
    {initial}
  </span>
);

const PEOPLE: readonly CommandGroup[] = [
  {
    heading: 'People',
    items: [
      { value: 'asha', label: 'Asha Rao', keywords: 'design', icon: avatar('A') },
      { value: 'mira', label: 'Mira Kale', keywords: 'finance', icon: avatar('M') },
      { value: 'jon', label: 'Jon Silva', keywords: 'sales', icon: avatar('J') },
      { value: 'dev', label: 'Dev Iyer', keywords: 'engineering', icon: avatar('D') },
    ],
  },
];

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        ${jsx('users')}
        Find a person
      </Button>
      <Command
        items={PEOPLE}
        labels={{
          title: 'Find a person',
          search: 'Search',
          placeholder: 'Search people',
          results: 'People',
          empty: 'Nobody matches. Try another word.',
          escape: 'Esc',
        }}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'labels',
      html: '',
      values: '{ title?, search, placeholder?, results, empty, escape?, move?, open?, close? }',
      description:
        "Every word the palette shows or reads out, in your language (the type <code>CommandLabels</code>): its name, the search box's name and hint, the list's name, the empty message, the Escape key's cap, and the foot's words after the keys. Leave out <code>move</code>, <code>open</code> and <code>close</code> for no foot. In HTML these words are your own markup.",
    },
    {
      name: 'items',
      html: '.cz-command-group',
      values: 'Groups: { heading, items }',
      description:
        'In the order they show. In HTML, each group holds its heading and its <code>.cz-command-item</code> rows.',
    },
    {
      name: 'shortcut',
      html: 'data-shortcut',
      values: 'A letter',
      fallback: 'k',
      description: 'Opens it with ⌘ or Ctrl, and no other key held.',
    },
    {
      name: 'onSelect',
      html: 'cz:select',
      values: '(item: CommandItem) => void',
      description: 'Called with the chosen item, as the palette closes.',
    },
    {
      name: 'open',
      html: 'command="show-modal"',
      values: 'true, false',
      description: 'Whether it is open, when the parent keeps the state.',
    },
    {
      name: 'defaultOpen',
      html: '',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts open, when it keeps its own state.',
    },
    {
      name: 'onOpenChange',
      html: '',
      values: '(open: boolean) => void',
      description: 'Called when it opens or closes.',
    },
    {
      name: 'heading (CommandGroup)',
      html: '.cz-command-heading',
      values: 'Text',
      description: "The heading over the group's items.",
    },
    {
      name: 'value (CommandItem)',
      html: 'data-value',
      values: 'Text',
      description: 'What the choice stands for; the label when left out.',
    },
    {
      name: 'label (CommandItem)',
      html: '',
      values: 'Text',
      description: "The text shown, and searched. In HTML, the item's own text.",
    },
    {
      name: 'keywords (CommandItem)',
      html: 'data-keywords',
      values: 'Words',
      description: 'More words that find it, such as <code>billing payments</code>.',
    },
    {
      name: 'icon (CommandItem)',
      html: '',
      values: 'An icon or avatar',
      description: 'Before the label; mark it <code>aria-hidden</code>.',
    },
    {
      name: 'hint (CommandItem)',
      html: '.cz-menu-hint',
      values: 'Text',
      description: 'A key hint at the end of the row, such as <code>G I</code>.',
    },
  ],
  html: [
    'Open it with <code>&lt;button commandfor="palette-id" command="show-modal"&gt;</code> or the shortcut. Each opening clears the search, makes the first item active and puts focus in the search box. Asked open again while it shrinks away, by the shortcut or its button, it grows back and stays as it was, search and all.',
    'Typing filters the items by their text and <code>data-keywords</code>: every word typed must appear. A group with nothing left hides, and <code>.cz-command-empty</code> shows when nothing matches. Items added to the list later, such as results that arrive from a server, are searched and reached too, and set up with their role and id as they come.',
    "Choosing an item, with Enter or a click, fires <code>cz:select</code> on the dialog with <code>{ item, value, label }</code>: <code>value</code> is the item's <code>data-value</code>, or its label. The palette then closes, leaving that value as its <code>returnValue</code>.",
    '<code>data-shortcut="p"</code> on the dialog sets the letter that opens it with ⌘ or Ctrl, <code>k</code> when left out.',
    '<code>commandPalette(root, options)</code> wires one palette and returns a function that undoes it, putting back every role, id and state it set. <code>options.shortcut</code> wins over <code>data-shortcut</code>. <code>enhance()</code> wires every <code>dialog.cz-command</code>.',
  ],
  keyboard: [
    [
      'Ctrl+K or ⌘+K',
      'Opens the palette from anywhere on the page, or closes it when it is open. Ctrl+Shift+K and Ctrl+Alt+K are left to the page and the browser. A keyboard with no Latin letters, such as a Cyrillic one, opens it with the key in the place of K. <code>shortcut</code> (<code>data-shortcut</code> in HTML) sets another letter.',
    ],
    [
      'Arrow Down or Arrow Up',
      'Moves to the next or the previous item, wrapping round at the ends; the plate follows.',
    ],
    ['Home or End', 'Stay with the words in the search box: they move the caret to the start or the end.'],
    ['Enter', 'Chooses the active item, unless an input method is still composing text.'],
    ['Escape', 'Closes the palette.'],
  ],
  accessibility: [
    'A native modal <code>&lt;dialog&gt;</code>, named by <code>aria-label</code>. React names it with <code>labels.title</code> unless you pass <code>aria-label</code> or <code>aria-labelledby</code>.',
    'Focus stays in the search box, a <code>combobox</code> whose <code>aria-activedescendant</code> points at the active option. The list is a <code>listbox</code> of options in labelled groups.',
    'A list holds options only, so the words for no match are hidden from it with <code>aria-hidden="true"</code> and said in the page\'s one status region instead, once each time the list runs out of matches.',
    'In HTML the behaviour sets the roles of the search box, the list and the items, and gives the list and the items ids. Write <code>aria-label</code> on the search box, <code>role="group"</code> and <code>aria-labelledby</code> on each group, and <code>aria-hidden</code> on icons and avatars.',
  ],
  notes: [
    'One palette answers the shortcut: the first one wired takes the press and marks it, so a second palette on the page stays shut. On this page the docs search comes first, so the examples open from their buttons.',
    'React draws every word from <code>labels</code>; in HTML they are your own markup. Adding the palette brings menu and kbd along, for its key hints and keys.',
  ],
  mistakes: [
    'A React <code>Command</code> without <code>labels</code> does not compile: it has no words of its own. Pass at least <code>search</code>, <code>results</code> and <code>empty</code> in your language.',
    'A search box without <code>aria-label</code> in the HTML is announced with no name; write one, as the example does.',
    'A second palette on the page with the same shortcut never opens from the keys: the first one takes the press. Give it another letter with <code>data-shortcut</code>, or open it from a button.',
  ],
};
