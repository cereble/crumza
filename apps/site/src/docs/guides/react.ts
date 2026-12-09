import { code, note } from '../render.ts';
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

export const react: Guide = {
  slug: 'react',
  title: 'React',
  summary:
    'Crumza for React: components that keep their state in React, can be controlled, and render the same markup and ARIA as the plain HTML versions.',
  snippets: [SETTINGS, CONTROLLED, ROUTER],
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
${note("<p>In Next.js's App Router, Crumza's components need client components: add <code>'use client'</code> to the file that renders them, or to the component files.</p>")}`,
    },
    {
      title: 'Helpers',
      body: `<p><code>lib/react</code> holds what the components share, for your own components too:</p>
<ul class="docs-list">
  <li><code>cx(...names)</code> joins class names, leaving out empty ones.</li>
  <li><code>useControllable(value, defaultValue, onChange)</code> is the controlled and uncontrolled state every component uses.</li>
  <li><code>useMergedRef(...refs)</code> gives one element to several refs.</li>
</ul>`,
    },
  ],
};
