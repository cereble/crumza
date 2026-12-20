import { type CSSProperties, type MouseEvent, type ReactNode, useState } from 'react';
import { Accordion, AccordionItem } from '../crumza/components/accordion';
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
  type SidenavState,
  SidenavToggle,
  Tabbar,
  TabbarItem,
  Topbar,
  TopbarActions,
} from '../crumza/components/app-shell';
import { Breadcrumbs } from '../crumza/components/breadcrumbs';
import { Button } from '../crumza/components/button';
import { Pagination } from '../crumza/components/pagination';
import { Tab, Tabs, TabsList, TabsPanel } from '../crumza/components/tabs';
import type { Demo } from './index.tsx';

const TABS = ['Overview', 'Activity', 'Members', 'Settings'];

function TabsDemo() {
  const [value, setValue] = useState('overview');
  return (
    <>
      <Tabs value={value} onValueChange={setValue} id="tabs-controlled">
        <TabsList aria-label="Project">
          {TABS.map((label) => (
            <Tab key={label} value={label.toLowerCase()}>
              {label}
            </Tab>
          ))}
        </TabsList>
        {TABS.map((label) => (
          <TabsPanel key={label} value={label.toLowerCase()}>
            <p className="cz-card-text">{label} panel</p>
          </TabsPanel>
        ))}
      </Tabs>
      <output id="tabs-value">{value}</output>
      <Tabs defaultValue="one" activation="manual" id="tabs-manual">
        <TabsList aria-label="Manual">
          <Tab value="one">One</Tab>
          <Tab value="two">Two</Tab>
        </TabsList>
        <TabsPanel value="one">First</TabsPanel>
        <TabsPanel value="two">Second</TabsPanel>
      </Tabs>
    </>
  );
}

function Icon({ children }: { readonly children: ReactNode }) {
  return (
    <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

interface Place {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly count?: number;
}

const LIBRARY: Place = {
  id: 'library',
  label: 'Library',
  count: 12,
  icon: <path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />,
};
const SEARCH: Place = {
  id: 'search',
  label: 'Search',
  icon: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </>
  ),
};
const TEAMS: readonly Place[] = [
  { id: 'general', label: 'General', icon: <path d="M10 4.5l-2 15M16 4.5l-2 15M5 9.5h14.5M4.5 14.5H19" /> },
  { id: 'design', label: 'Design', icon: <path d="M4 20h4L19 9l-4-4L4 16z" /> },
  {
    id: 'field-ops',
    label: 'Field ops',
    icon: (
      <>
        <path d="M12 20.5s-6-5.3-6-10.2a6 6 0 0 1 12 0c0 4.9-6 10.2-6 10.2z" />
        <circle cx="12" cy="10.3" r="2.2" />
      </>
    ),
  },
];
const MEMBERS: Place = {
  id: 'members',
  label: 'Members',
  count: 4,
  icon: (
    <>
      <circle cx="9.5" cy="8.5" r="3.5" />
      <path d="M3.5 19.5a6 6 0 0 1 12 0M15.5 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14a6 6 0 0 1 3 5.5" />
    </>
  ),
};
const SETTINGS: Place = {
  id: 'settings',
  label: 'Settings',
  icon: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6" />
    </>
  ),
};
const PLACES = [LIBRARY, SEARCH, ...TEAMS, MEMBERS, SETTINGS];

const FILES = [
  ['pitch-deck.html', 'Asha Rao', '2 hours ago', '1,204'],
  ['field-report.html', 'Jon Silva', 'Yesterday', '386'],
  ['launch-plan.html', 'Mira Kale', '3 days ago', '92'],
  ['brand-guide.html', 'Dev Iyer', 'Last week', '2,310'],
];

function AppShellDemo() {
  const [sidenav, setSidenav] = useState<SidenavState>('open');
  const [place, setPlace] = useState('library');
  // Every place links to this section; choosing one makes it current instead of leaving.
  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setPlace(id);
  };
  const navItem = ({ id, label, icon, count }: Place) => (
    <NavItem
      key={id}
      href="#app-shell"
      icon={<Icon>{icon}</Icon>}
      count={count}
      current={place === id}
      onClick={go(id)}
    >
      {label}
    </NavItem>
  );
  const tabbarItem = ({ id, label, icon }: Place) => (
    <TabbarItem key={id} href="#app-shell" icon={<Icon>{icon}</Icon>} current={place === id} onClick={go(id)}>
      {label}
    </TabbarItem>
  );
  return (
    <>
      <AppShell
        id="app-shell-demo"
        contained
        sidenav={sidenav}
        onSidenavChange={setSidenav}
        storageKey="cz-react-sidenav"
        collapseLabel="Collapse sidebar"
        expandLabel="Open sidebar"
        style={{ '--cz-app-h': '464px' } as CSSProperties}
      >
        <Sidenav>
          <SidenavHead>
            <a className="cz-switcher" href="#app-shell">
              <span className="cz-avatar" data-tone="warning" aria-hidden="true">
                H
              </span>
              <span className="cz-nav-label">Harbor</span>
            </a>
          </SidenavHead>
          <SidenavBody aria-label="Harbor">
            {navItem(LIBRARY)}
            {navItem(SEARCH)}
            <NavSection
              action={
                <button className="cz-nav-action" type="button" aria-label="New team">
                  <Icon>
                    <path d="M12 5v14M5 12h14" />
                  </Icon>
                </button>
              }
            >
              Teams
            </NavSection>
            {TEAMS.map(navItem)}
            <NavGap />
            {navItem(MEMBERS)}
            {navItem(SETTINGS)}
          </SidenavBody>
          <SidenavFoot>
            <NavItem
              href="#app-shell"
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
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[
              { label: 'Harbor', href: '#app-shell' },
              { label: PLACES.find(({ id }) => id === place)?.label ?? '' },
            ]}
          />
          <TopbarActions>
            <Button>Upload</Button>
          </TopbarActions>
        </Topbar>
        <Main>
          <div className="cz-table-scroll">
            <table className="cz-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Owner</th>
                  <th>Updated</th>
                  <th data-num="">Views</th>
                </tr>
              </thead>
              <tbody>
                {FILES.map(([name, owner, updated, views]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{owner}</td>
                    <td>{updated}</td>
                    <td data-num="">{views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Main>
        <Tabbar aria-label="Harbor">{[LIBRARY, SEARCH, MEMBERS, SETTINGS].map(tabbarItem)}</Tabbar>
      </AppShell>
      <output id="app-shell-value">{sidenav}</output>
    </>
  );
}

function AccordionDemo() {
  // The parent keeps the last item; the others keep their own state.
  const [refunds, setRefunds] = useState(false);
  const [heard, setHeard] = useState(0);
  return (
    <>
      <Accordion id="accordion-exclusive" exclusive style={{ maxWidth: 600 }}>
        <AccordionItem summary="What happens to my files when the trial ends?" defaultOpen>
          They stay for 30 days. Pick a plan any time in those 30 days and everything is where you left it.
        </AccordionItem>
        <AccordionItem summary="Can I change plans later?">
          Yes. Changes take effect at once and the price is prorated.
        </AccordionItem>
        <AccordionItem summary="Do you offer refunds?" open={refunds} onOpenChange={setRefunds}>
          Within 14 days of a payment, no questions asked.
        </AccordionItem>
      </Accordion>
      <output id="accordion-value">{refunds ? 'open' : 'closed'}</output>
      <Accordion id="accordion-many" style={{ maxWidth: 600 }}>
        <AccordionItem summary="Shipping">Two to four working days.</AccordionItem>
        <AccordionItem summary="Returns">Free within 30 days.</AccordionItem>
      </Accordion>
      {/* The outer item counts only its own toggles, not the inner item's. */}
      <Accordion id="accordion-nested" style={{ maxWidth: 600 }}>
        <AccordionItem summary="Billing" defaultOpen onToggle={() => setHeard((count) => count + 1)}>
          <Accordion>
            <AccordionItem summary="Invoices">Sent on the first of each month.</AccordionItem>
          </Accordion>
        </AccordionItem>
      </Accordion>
      <output id="accordion-heard">{heard}</output>
    </>
  );
}

function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      id="breadcrumbs-demo"
      aria-label="Breadcrumb"
      items={[
        { label: 'Workspace', href: '#breadcrumbs' },
        { label: 'Billing', href: '#breadcrumbs' },
        { label: 'Invoices', href: '#breadcrumbs' },
        { label: 'Invoice 2041' },
      ]}
    />
  );
}

const PAGINATION_LABELS = { previous: 'Previous page', next: 'Next page' };

function PaginationDemo() {
  const [page, setPage] = useState(2);
  return (
    <>
      <Pagination
        id="pagination-controlled"
        aria-label="Pages"
        labels={PAGINATION_LABELS}
        count={12}
        page={page}
        onPageChange={setPage}
      />
      <output id="pagination-value">{page}</output>
      <Pagination id="pagination-own" aria-label="Pages" labels={PAGINATION_LABELS} count={5} defaultPage={3} />
    </>
  );
}

export const demos: readonly Demo[] = [
  { name: 'tabs', Demo: TabsDemo },
  { name: 'app-shell', Demo: AppShellDemo },
  { name: 'accordion', Demo: AccordionDemo },
  { name: 'breadcrumbs', Demo: BreadcrumbsDemo },
  { name: 'pagination', Demo: PaginationDemo },
];
