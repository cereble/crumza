import { code } from '../render.ts';
import type { Guide } from '../types.ts';

const SETTINGS = `
import { Button } from './crumza/components/button';
import { Tab, Tabs, TabsList, TabsPanel } from './crumza/components/tabs';

export function Example() {
  return (
    <Tabs defaultValue="profile">
      <TabsList aria-label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="billing">Billing</Tab>
      </TabsList>
      <TabsPanel value="profile">
        <Button variant="solid">Save changes</Button>
      </TabsPanel>
      <TabsPanel value="billing">Your plan and invoices.</TabsPanel>
    </Tabs>
  );
}`;

const DESKTOP = `
import { useRef } from 'react';
import { split } from './crumza/components/split';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  // Wired once React has drawn the markup, and undone when it leaves the page.
  useBehavior(ref, split);
  return (
    <div ref={ref} className="cz-split" data-label-resize="Resize" style={{ blockSize: 220 }}>
      <section className="cz-pane" data-size="200" data-min="140" aria-label="Files" />
      <hr className="cz-split-handle" aria-label="Resize the files" />
      <section className="cz-pane" aria-label="Editor" />
    </div>
  );
}`;

const CONTROLLED = `
import { useState } from 'react';
import { Switch } from './crumza/components/switch';

export function Example() {
  const [live, setLive] = useState(true);
  return (
    <Switch checked={live} onCheckedChange={setLive}>
      Live updates {live ? 'on' : 'off'}
    </Switch>
  );
}`;

const ROUTER = `
import type { ComponentProps } from 'react';
import { Link } from './crumza/components/link';

// Your router's link, standing in here for Next.js's Link or React Router's.
function RouterLink(props: ComponentProps<'a'>) {
  return <a {...props} />;
}

export function Example() {
  return (
    <Link href="/pricing" render={RouterLink}>
      See pricing
    </Link>
  );
}`;

const LAYOUT = `
import type { ReactNode } from 'react';
import { ToastProvider } from './crumza/components/toast';
import { themeScript } from './crumza/lib/theme';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}`;

const CLIENT_PART = `
'use client';

import { Menu } from './crumza/components/menu';
import { Popover, PopoverTrigger } from './crumza/components/popover';

export function ProjectActions() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" tone="neutral">
        Actions
      </PopoverTrigger>
      <Menu
        items={[
          { label: 'Rename', value: 'rename' },
          { label: 'Archive', value: 'archive' },
        ]}
        onSelect={({ value }) => console.log(value)}
      />
    </Popover>
  );
}`;

export const react: Guide = {
  slug: 'react',
  title: 'React',
  summary:
    'Crumza for React: components that keep their state in React, can be controlled, and render the same markup and ARIA as the plain HTML versions.',
  snippets: [SETTINGS, CONTROLLED, ROUTER, LAYOUT, CLIENT_PART, DESKTOP],
  sections: [
    {
      title: 'Using components',
      body: `<p>Import a component from its file in your Crumza folder. Parts of a component are named exports of the same file.</p>
${code(SETTINGS, 'tsx')}`,
    },
    {
      title: 'Controlled and uncontrolled',
      body: `<p>Each component keeps its own state, and starts from a default such as <code>defaultValue</code>, <code>defaultOpen</code> or <code>defaultChecked</code>. Pass the value and its change callback to control it: <code>value</code> and <code>onValueChange</code>, <code>open</code> and <code>onOpenChange</code>, <code>checked</code> and <code>onCheckedChange</code>. Each component's page lists its own under API reference.</p>
${code(CONTROLLED, 'tsx')}`,
    },
    {
      title: 'Props, refs and classes',
      body: `<p>Every prop a component does not use goes on to its element, and so does <code>ref</code>, as a plain prop in React 19. <code>className</code> is added to the component's own classes, so a Tailwind utility or a class of yours sits beside <code>cz-button</code> and wins over it.</p>
<p>Where a component is a link, <code>render</code> draws it with your router's link instead of an <code>&lt;a&gt;</code>:</p>
${code(ROUTER, 'tsx')}`,
    },
    {
      title: 'Motion in React',
      body: `<p>Components run the same springs as the plain HTML versions, from effects, after React has rendered. Nothing touches <code>window</code> or <code>document</code> during render, so components render on the server; their motion starts once they are on the page.</p>
<p>Every component that keeps state or handles events already starts with <code>'use client'</code>, so you can render it from a server component. The ones that only draw markup, such as <code>Badge</code>, <code>Link</code> and <code>Progress</code>, have no <code>'use client'</code> and send no script.</p>`,
    },
    {
      title: 'Next.js App Router',
      body: `<p>Put the theme script in the root layout's <code>&lt;head&gt;</code>, so the remembered mode and corners are set before the first paint. The script changes attributes on <code>&lt;html&gt;</code> before React loads, so tell React to expect it with <code>suppressHydrationWarning</code>. Mount <code>ToastProvider</code> once, around the page, if you show toasts.</p>
${code(LAYOUT, 'tsx', 'app/layout.tsx')}
<p>The examples import from <code>./crumza/</code>; write the path your project resolves. In a Next.js project with the default <code>@/*</code> alias, that is <code>@/crumza/components/toast</code>.</p>
<p>A server component cannot pass a function to a client component. Event props such as <code>onSelect</code>, <code>onValueChange</code>, <code>onOpenChange</code> and <code>onCheckedChange</code> are functions, so render the part that needs them from a file that starts with <code>'use client'</code>, and keep the page itself a server component. A <code>render</code> prop takes a component: pass one from a client module, such as Next.js's <code>Link</code>, or set it inside a client component.</p>
${code(CLIENT_PART, 'tsx', 'app/settings/actions.tsx')}`,
    },
    {
      title: 'Desktop parts in React',
      body: `<p>The desktop parts, such as the title bar, the split view, the tree, the spreadsheet and the find bar, are plain HTML with a behaviour. In React, write the part's markup as JSX and wire its behaviour with <code>useBehavior(ref, behaviour)</code> from <code>lib/react</code>: it attaches once React has drawn the element and undoes itself when the element leaves, under <code>StrictMode</code> too.</p>
${code(DESKTOP, 'tsx')}
<p>A part tells you what happened with events on its element, such as <code>cz:select</code> and <code>cz:change</code>: listen for them in an effect and keep what you need in state. Each part's page shows its markup in React beside the plain HTML, and lists its events.</p>`,
    },
    {
      title: 'Helpers',
      body: `<p><code>lib/react</code> holds what the components share, for your own components too. Every component brings it; <code>npx crumza view react</code> lists each export with its signature.</p>
<ul class="docs-list">
  <li><code>cx(...names)</code> joins class names, leaving out empty ones. It is also in <code>lib/cx</code> on its own, which holds no hook, for components that stay on the server.</li>
  <li><code>useControllable(value, defaultValue, onChange)</code> is the controlled and uncontrolled state every component uses.</li>
  <li><code>useMergedRef(...refs)</code> gives one element to several refs.</li>
  <li><code>useBehavior(ref, behaviour)</code> wires a plain HTML behaviour, such as a desktop part's, to an element React renders.</li>
</ul>`,
    },
  ],
};
