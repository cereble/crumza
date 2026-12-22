import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const appShell: ComponentDoc = {
  slug: 'app-shell',
  name: 'App shell',
  group: 'Navigation',
  summary:
    'The frame of an app: a side nav, a top bar and the main area, with a tab bar on phones. The side nav folds to a rail of icons, remembers the choice, and peeks open over the page when you rest on it or Tab into it.',
  examples: [
    {
      layout: 'block',
      html: `
<div class="cz-app" data-contained style="--cz-app-h: 420px">
  <div class="cz-sidenav">
    <div class="cz-sidenav-head">
      <a class="cz-switcher" href="#home"><span class="cz-avatar" aria-hidden="true">H</span><span class="cz-nav-label">Harbor</span></a>
    </div>
    <nav class="cz-sidenav-body" aria-label="Harbor">
      <a class="cz-nav-item" href="#library" aria-current="page">${svg('folder')}<span class="cz-nav-label">Library</span><span class="cz-nav-count">12</span></a>
      <a class="cz-nav-item" href="#search">${svg('search')}<span class="cz-nav-label">Search</span></a>
      <div class="cz-nav-section"><span>Teams</span><button type="button" class="cz-nav-action" aria-label="New team">${svg('plus')}</button></div>
      <a class="cz-nav-item" href="#general">${svg('hash')}<span class="cz-nav-label">General</span></a>
      <a class="cz-nav-item" href="#design">${svg('edit')}<span class="cz-nav-label">Design</span></a>
      <div class="cz-nav-gap" role="none"></div>
      <a class="cz-nav-item" href="#members">${svg('users')}<span class="cz-nav-label">Members</span><span class="cz-nav-count">4</span></a>
      <a class="cz-nav-item" href="#settings">${svg('settings')}<span class="cz-nav-label">Settings</span></a>
    </nav>
    <div class="cz-sidenav-foot">
      <a class="cz-nav-item" href="#account"><span class="cz-avatar" aria-hidden="true">AR</span><span class="cz-nav-label">Asha Rao</span></a>
    </div>
  </div>
  <header class="cz-topbar">
    <button type="button" class="cz-button cz-sidenav-toggle" data-variant="ghost" data-tone="neutral" data-icon data-label-open="Collapse sidebar" data-label-rail="Open sidebar" aria-label="Collapse sidebar">${svg('sidebar')}</button>
    <span class="cz-topbar-title">Library</span>
    <div class="cz-topbar-actions">
      <button type="button" class="cz-button" data-variant="solid">Upload</button>
    </div>
  </header>
  <div class="cz-main">
    <div class="cz-table-scroll">
      <table class="cz-table">
        <thead><tr><th>Name</th><th>Owner</th><th>Updated</th></tr></thead>
        <tbody>
          <tr><td>Launch plan</td><td>Asha Rao</td><td>2 hours ago</td></tr>
          <tr><td>Field report</td><td>Jon Silva</td><td>Yesterday</td></tr>
          <tr><td>Brand guide</td><td>Mira Kale</td><td>3 days ago</td></tr>
          <tr><td>Pitch deck</td><td>Dev Iyer</td><td>Last week</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <nav class="cz-tabbar" aria-label="Harbor">
    <a class="cz-tabbar-item" href="#library" aria-current="page">${svg('folder')}<span>Library</span></a>
    <a class="cz-tabbar-item" href="#search">${svg('search')}<span>Search</span></a>
    <a class="cz-tabbar-item" href="#members">${svg('users')}<span>Members</span></a>
    <a class="cz-tabbar-item" href="#settings">${svg('settings')}<span>Settings</span></a>
  </nav>
</div>`,
      react: `
import type { CSSProperties } from 'react';
import {
  AppShell,
  Main,
  NavGap,
  NavItem,
  NavSection,
  Sidenav,
  SidenavBody,
  SidenavFoot,
  SidenavHead,
  SidenavToggle,
  Tabbar,
  TabbarItem,
  Topbar,
  TopbarActions,
  TopbarTitle,
} from './crumza/components/app-shell';
import { Button } from './crumza/components/button';
import { Table } from './crumza/components/table';

export function Example() {
  const files = [
    ['Launch plan', 'Asha Rao', '2 hours ago'],
    ['Field report', 'Jon Silva', 'Yesterday'],
    ['Brand guide', 'Mira Kale', '3 days ago'],
    ['Pitch deck', 'Dev Iyer', 'Last week'],
  ] as const;
  return (
    <AppShell
      contained
      collapseLabel="Collapse sidebar"
      expandLabel="Open sidebar"
      style={{ '--cz-app-h': '420px' } as CSSProperties}
    >
      <Sidenav>
        <SidenavHead>
          <a className="cz-switcher" href="#home">
            <span className="cz-avatar" aria-hidden="true">
              H
            </span>
            <span className="cz-nav-label">Harbor</span>
          </a>
        </SidenavHead>
        <SidenavBody aria-label="Harbor">
          <NavItem href="#library" icon={${jsx('folder')}} count={12} current>
            Library
          </NavItem>
          <NavItem href="#search" icon={${jsx('search')}}>
            Search
          </NavItem>
          <NavSection
            action={
              <button type="button" className="cz-nav-action" aria-label="New team">
                ${jsx('plus')}
              </button>
            }
          >
            Teams
          </NavSection>
          <NavItem href="#general" icon={${jsx('hash')}}>
            General
          </NavItem>
          <NavItem href="#design" icon={${jsx('edit')}}>
            Design
          </NavItem>
          <NavGap />
          <NavItem href="#members" icon={${jsx('users')}} count={4}>
            Members
          </NavItem>
          <NavItem href="#settings" icon={${jsx('settings')}}>
            Settings
          </NavItem>
        </SidenavBody>
        <SidenavFoot>
          <NavItem
            href="#account"
            icon={
              <span className="cz-avatar" aria-hidden="true">
                AR
              </span>
            }
          >
            Asha Rao
          </NavItem>
        </SidenavFoot>
      </Sidenav>
      <Topbar>
        <SidenavToggle />
        <TopbarTitle>Library</TopbarTitle>
        <TopbarActions>
          <Button>Upload</Button>
        </TopbarActions>
      </Topbar>
      <Main>
        <Table columns={[{ label: 'Name' }, { label: 'Owner' }, { label: 'Updated' }]}>
          {files.map(([name, owner, updated]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{owner}</td>
              <td>{updated}</td>
            </tr>
          ))}
        </Table>
      </Main>
      <Tabbar aria-label="Harbor">
        <TabbarItem href="#library" icon={${jsx('folder')}} current>
          Library
        </TabbarItem>
        <TabbarItem href="#search" icon={${jsx('search')}}>
          Search
        </TabbarItem>
        <TabbarItem href="#members" icon={${jsx('users')}}>
          Members
        </TabbarItem>
        <TabbarItem href="#settings" icon={${jsx('settings')}}>
          Settings
        </TabbarItem>
      </Tabbar>
    </AppShell>
  );
}`,
    },
    {
      title: 'Starting as a rail',
      description:
        '<code>data-cz-sidenav="rail"</code> starts the side nav folded until someone chooses. Sub-items, the items without an icon, fold away in the rail, and the plate rests on their group, marked <code>aria-current="true"</code>.',
      layout: 'block',
      html: `
<div class="cz-app" data-contained data-cz-sidenav="rail" data-cz-sidenav-key="app-shell-rail" style="--cz-app-h: 320px">
  <div class="cz-sidenav">
    <div class="cz-sidenav-head">
      <a class="cz-switcher" href="#home"><span class="cz-avatar" aria-hidden="true">H</span><span class="cz-nav-label">Harbor</span></a>
    </div>
    <nav class="cz-sidenav-body" aria-label="Harbor">
      <a class="cz-nav-item" href="#inbox">${svg('bell')}<span class="cz-nav-label">Inbox</span><span class="cz-nav-count">3</span></a>
      <a class="cz-nav-item" href="#projects" aria-current="true">${svg('folder')}<span class="cz-nav-label">Projects</span></a>
      <a class="cz-nav-item" href="#field-report" aria-current="page"><span class="cz-nav-label">Field report</span></a>
      <a class="cz-nav-item" href="#launch-plan"><span class="cz-nav-label">Launch plan</span></a>
      <a class="cz-nav-item" href="#members">${svg('users')}<span class="cz-nav-label">Members</span></a>
    </nav>
  </div>
  <header class="cz-topbar">
    <button type="button" class="cz-button cz-sidenav-toggle" data-variant="ghost" data-tone="neutral" data-icon data-label-open="Collapse sidebar" data-label-rail="Open sidebar" aria-label="Open sidebar">${svg('sidebar')}</button>
    <span class="cz-topbar-title">Field report</span>
  </header>
  <div class="cz-main">
    <p>Jon Silva shared the field report yesterday. Mira Kale and Dev Iyer have left notes.</p>
  </div>
</div>`,
      react: `
import type { CSSProperties } from 'react';
import {
  AppShell,
  Main,
  NavItem,
  Sidenav,
  SidenavBody,
  SidenavHead,
  SidenavToggle,
  Topbar,
  TopbarTitle,
} from './crumza/components/app-shell';

export function Example() {
  return (
    <AppShell
      contained
      defaultSidenav="rail"
      storageKey="app-shell-rail"
      collapseLabel="Collapse sidebar"
      expandLabel="Open sidebar"
      style={{ '--cz-app-h': '320px' } as CSSProperties}
    >
      <Sidenav>
        <SidenavHead>
          <a className="cz-switcher" href="#home">
            <span className="cz-avatar" aria-hidden="true">
              H
            </span>
            <span className="cz-nav-label">Harbor</span>
          </a>
        </SidenavHead>
        <SidenavBody aria-label="Harbor">
          <NavItem href="#inbox" icon={${jsx('bell')}} count={3}>
            Inbox
          </NavItem>
          <NavItem href="#projects" icon={${jsx('folder')}} aria-current="true">
            Projects
          </NavItem>
          <NavItem href="#field-report" current>
            Field report
          </NavItem>
          <NavItem href="#launch-plan">Launch plan</NavItem>
          <NavItem href="#members" icon={${jsx('users')}}>
            Members
          </NavItem>
        </SidenavBody>
      </Sidenav>
      <Topbar>
        <SidenavToggle />
        <TopbarTitle>Field report</TopbarTitle>
      </Topbar>
      <Main>
        <p>Jon Silva shared the field report yesterday. Mira Kale and Dev Iyer have left notes.</p>
      </Main>
    </AppShell>
  );
}`,
    },
    {
      title: 'Without a side nav',
      description:
        'Leave the side nav out and the main area takes the full width, with no collapse button; phones still get the tab bar at the foot.',
      layout: 'block',
      html: `
<div class="cz-app" data-contained style="--cz-app-h: 240px">
  <header class="cz-topbar">
    <span class="cz-topbar-title">Harbor</span>
    <div class="cz-topbar-actions">
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Search">${svg('search')}</button>
    </div>
  </header>
  <div class="cz-main">
    <p>Three boards changed since yesterday.</p>
  </div>
  <nav class="cz-tabbar" aria-label="Harbor">
    <a class="cz-tabbar-item" href="#home" aria-current="page">${svg('home')}<span>Home</span></a>
    <a class="cz-tabbar-item" href="#boards">${svg('folder')}<span>Boards</span></a>
    <a class="cz-tabbar-item" href="#account">${svg('user')}<span>Account</span></a>
  </nav>
</div>`,
      react: `
import type { CSSProperties } from 'react';
import {
  AppShell,
  Main,
  Tabbar,
  TabbarItem,
  Topbar,
  TopbarActions,
  TopbarTitle,
} from './crumza/components/app-shell';
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <AppShell contained style={{ '--cz-app-h': '240px' } as CSSProperties}>
      <Topbar>
        <TopbarTitle>Harbor</TopbarTitle>
        <TopbarActions>
          <Button variant="ghost" tone="neutral" icon aria-label="Search">
            ${jsx('search')}
          </Button>
        </TopbarActions>
      </Topbar>
      <Main>
        <p>Three boards changed since yesterday.</p>
      </Main>
      <Tabbar aria-label="Harbor">
        <TabbarItem href="#home" icon={${jsx('home')}} current>
          Home
        </TabbarItem>
        <TabbarItem href="#boards" icon={${jsx('folder')}}>
          Boards
        </TabbarItem>
        <TabbarItem href="#account" icon={${jsx('user')}}>
          Account
        </TabbarItem>
      </Tabbar>
    </AppShell>
  );
}`,
    },
  ],
  props: [
    {
      name: 'sidenav',
      html: '',
      values: 'open, rail',
      description: 'Open, or folded to a rail of icons, when the parent keeps it.',
    },
    {
      name: 'defaultSidenav',
      html: 'data-cz-sidenav',
      values: 'open, rail',
      fallback: 'open',
      description: 'The side nav on wide screens until someone chooses; tablets start in the rail.',
    },
    {
      name: 'onSidenavChange',
      html: '',
      values: '(state) => void',
      description:
        'Called when the side nav opens or folds: by its collapse button, the remembered choice or the screen width.',
    },
    {
      name: 'storageKey',
      html: 'data-cz-sidenav-key',
      values: 'a localStorage key',
      fallback: 'cz-sidenav',
      description: 'Where the choice is remembered. Shells that share a key share the choice.',
    },
    {
      name: 'collapseLabel',
      html: 'data-label-open',
      values: 'words',
      description: `The collapse button's name while the side nav is open. In plain HTML it goes on the button.`,
    },
    {
      name: 'expandLabel',
      html: 'data-label-rail',
      values: 'words',
      description: 'Its name while the side nav is a rail.',
    },
    {
      name: 'peekDelay',
      html: '',
      values: 'milliseconds',
      fallback: '100',
      description: 'How long the pointer rests on the rail before it peeks.',
    },
    {
      name: 'contained',
      html: 'data-contained',
      values: 'true, false',
      fallback: 'false',
      description: 'Fills its own box, <code>--cz-app-h</code> tall, and scrolls inside it, instead of the window.',
    },
    {
      name: 'icon (NavItem)',
      html: 'svg, .cz-avatar',
      values: 'an svg or an avatar',
      description: 'Items without one are sub-items: they start at the labels and fold away in the rail.',
    },
    {
      name: 'count (NavItem)',
      html: '.cz-nav-count',
      values: 'a number or a few words',
      description: 'A small number at the end, such as unread items.',
    },
    {
      name: 'current (NavItem)',
      html: 'aria-current="page"',
      values: 'true, false',
      fallback: 'false',
      description: 'The place the app is on: the plate rests on it.',
    },
    {
      name: 'render (NavItem)',
      html: '',
      values: 'a link component',
      fallback: 'a',
      description: `Your router's link, drawn in place of the anchor with the same props.`,
    },
    {
      name: 'current (TabbarItem)',
      html: 'aria-current="page"',
      values: 'true, false',
      fallback: 'false',
      description: 'TabbarItem takes <code>icon</code> and <code>render</code> as NavItem does.',
    },
    {
      name: 'action (NavSection)',
      html: '.cz-nav-action',
      values: 'a button',
      description: 'A small button at the end of the section label, such as one that adds to the section.',
    },
  ],
  html: [
    `<code>enhance()</code> wires every <code>.cz-app</code> that has a <code>.cz-sidenav</code>. <code>shell(app, { key, delay })</code> wires one and returns a function that undoes it: <code>key</code> is where the choice is remembered (by default the app's <code>data-cz-sidenav-key</code>, else <code>cz-sidenav</code>), and <code>delay</code> how long the pointer rests on the rail before it peeks, 100 ms by default.`,
    'The state shows on the app as <code>data-cz-sidenav</code>, <code>open</code> or <code>rail</code>, with <code>data-cz-peek</code> while the rail peeks. A press on the collapse button fires <code>cz:sidenav</code> on the app, with <code>{ state }</code>.',
    'The collapse button is a <code>.cz-sidenav-toggle</code>, first in the top bar or in the side nav. Its words go in <code>data-label-open</code> and <code>data-label-rail</code>; the behaviour writes the one for the state into its <code>aria-label</code>, or into its <code>.cz-nav-label</code> when it has one.',
    'Move <code>aria-current</code> when the place changes, and the plate follows it.',
    'An item with <code>aria-disabled="true"</code>, in the side nav or the tab bar, stays focusable so it can be found, but a press on it goes nowhere, before a router hears of it; the plate passes it by. React\'s <code>NavItem</code> and <code>TabbarItem</code> do the same.',
    "On the rail, each item's tooltip shows its <code>data-tip</code>, else the text of its <code>.cz-nav-label</code>, else its <code>aria-label</code>.",
  ],
  keyboard: [
    ['Tab', 'Moving focus into the rail peeks it open at once; moving it out of the side nav folds it again.'],
    [
      'Escape',
      'Folds a peeking rail where it is, until focus and the pointer leave it. With a menu open from the side nav, the menu closes first.',
    ],
    [
      'Enter or Space',
      'On the collapse button, folds the side nav to the rail or opens it. From the keyboard the change lands at once.',
    ],
  ],
  accessibility: [
    `The side nav's list and the tab bar are <code>&lt;nav&gt;</code> elements: name each with <code>aria-label</code>. When the shell is the page, give the main area <code>role="main"</code>.`,
    'The current place carries <code>aria-current="page"</code>.',
    'The collapse button is named for what it will do: <code>collapseLabel</code> or <code>expandLabel</code>, <code>data-label-open</code> or <code>data-label-rail</code> in plain HTML.',
    `In the rail the labels fade but stay, so every item keeps its name. The rail's tooltips show the name without repeating it to assistive technology.`,
    'Sub-items fold away in the rail and leave the tab order until the side nav opens.',
    'Focus shows the way hover does: the plate comes to the focused item.',
  ],
  notes: [
    `The parts: <code>AppShell</code> (<code>.cz-app</code>) holds a <code>Sidenav</code> (<code>.cz-sidenav</code>, with <code>SidenavHead</code>, <code>SidenavBody</code> and <code>SidenavFoot</code>), a <code>Topbar</code> (<code>.cz-topbar</code>, with <code>SidenavToggle</code>, <code>TopbarTitle</code> and <code>TopbarActions</code>), the <code>Main</code> area (<code>.cz-main</code>) and a <code>Tabbar</code> (<code>.cz-tabbar</code>, with <code>TabbarItem</code>). <code>NavItem</code>, <code>NavSection</code> and <code>NavGap</code> make the side nav's list; a <code>.cz-switcher</code> in its head holds the workspace or the app's mark.`,
    `The side nav is open, 200 px wide, or a rail of icons, 60 px at desktop density and 64 px at comfortable. Only widths move, on a spring: every icon stays on the rail's centre line while labels and counts fade. Tablets, 720 to 1023 px wide, start in the rail until someone chooses. The collapse button's choice is remembered, and it wins over the screen and the default.`,
    'Resting on the rail, or Tabbing into it, peeks it open as a raised layer over the main area, which does not move; leaving folds it again. A menu opened from the side nav keeps it peeking while the menu is open. While the rail stays folded, each item names itself in a tooltip on its end side.',
    `In the rail the plate rests on the deepest current item that still shows. Mark a sub-item's group with <code>aria-current="true"</code> as well, and the plate rests on the group while the sub-item is folded away.`,
    `The top bar is as tall as the side nav's head, 48 px at desktop density and 56 px at comfortable, so the two line up, and it keeps the main area's side padding, so the collapse button's icon, the title and the content start on one line. It stays at the top as the page scrolls, and whatever scrolls into view stops below it.`,
    'Under 720 px the side nav and the collapse button give way to the tab bar, which holds to the foot above the safe area; the main area keeps clear of it. Keep the tab bar to five places at most.',
    `Sizes are tokens: <code>--cz-sidenav-open</code> and <code>--cz-sidenav-rail</code> for the side nav, <code>--cz-bar</code> for the top bar and the side nav's head, <code>--cz-main-pad</code> and, from 1024 px, <code>--cz-main-pad-wide</code> for the main area, <code>--cz-tabbar</code> for the tab bar, and <code>--cz-app-h</code> for the shell's height, the window's by default.`,
  ],
};
