import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const sidebar: ComponentDoc = {
  slug: 'sidebar',
  name: 'Sidebar',
  group: 'Navigation',
  summary:
    'The side panel of a desktop app: places, folding sections and a foot, with one plate under the pointer and rows that arrive in turn as a section opens.',
  examples: [
    {
      description:
        'Mark the current place with <code>aria-current="page"</code>. A section is a native <code>details</code>: it opens on a spring with its rows arriving one after another, and closes quicker. There is no React component: React wires the same markup with <code>useBehavior</code>.',
      layout: 'block',
      html: `
<nav class="cz-sidebar" aria-label="Harbor" style="max-inline-size: 240px">
  <div class="cz-sidebar-head"><span class="cz-sidebar-title">Harbor</span></div>
  <div class="cz-sidebar-body">
    <a class="cz-sidebar-item" href="#overview" aria-current="page">${svg('home')}<span>Overview</span></a>
    <a class="cz-sidebar-item" href="#customers">${svg('users')}<span>Customers</span><span class="cz-sidebar-count">128</span></a>
    <a class="cz-sidebar-item" href="#invoices">${svg('file')}<span>Invoices</span><span class="cz-sidebar-count">36</span></a>
  </div>
  <details class="cz-sidebar-section" open>
    <summary class="cz-sidebar-heading">Teams</summary>
    <div class="cz-sidebar-body">
      <a class="cz-sidebar-item" href="#design">${svg('folder')}<span>Design</span></a>
      <a class="cz-sidebar-item" href="#growth">${svg('folder')}<span>Growth</span></a>
      <a class="cz-sidebar-item" href="#finance" aria-disabled="true">${svg('folder')}<span>Finance</span></a>
    </div>
  </details>
</nav>`,
      react: `
import { useRef } from 'react';
import { sidebar } from './crumza/components/sidebar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLElement>(null);
  useBehavior(ref, sidebar);
  return (
    <nav ref={ref} className="cz-sidebar" aria-label="Harbor" style={{ maxInlineSize: 240 }}>
      <div className="cz-sidebar-head">
        <span className="cz-sidebar-title">Harbor</span>
      </div>
      <div className="cz-sidebar-body">
        <a className="cz-sidebar-item" href="#overview" aria-current="page">
          ${jsx('home')}
          <span>Overview</span>
        </a>
        <a className="cz-sidebar-item" href="#customers">
          ${jsx('users')}
          <span>Customers</span>
          <span className="cz-sidebar-count">128</span>
        </a>
        <a className="cz-sidebar-item" href="#invoices">
          ${jsx('file')}
          <span>Invoices</span>
          <span className="cz-sidebar-count">36</span>
        </a>
      </div>
      <details className="cz-sidebar-section" open>
        <summary className="cz-sidebar-heading">Teams</summary>
        <div className="cz-sidebar-body">
          <a className="cz-sidebar-item" href="#design">
            ${jsx('folder')}
            <span>Design</span>
          </a>
          <a className="cz-sidebar-item" href="#growth">
            ${jsx('folder')}
            <span>Growth</span>
          </a>
          <a className="cz-sidebar-item" href="#finance" aria-disabled="true">
            ${jsx('folder')}
            <span>Finance</span>
          </a>
        </div>
      </details>
    </nav>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-sidebar</code>. <code>sidebar(root)</code>, from <code>./crumza/components/sidebar.js</code>, wires one and returns a function that undoes it, putting back every style it set. In React, pass <code>sidebar</code> to <code>useBehavior(ref, sidebar)</code> from <code>./crumza/lib/react</code>, with the ref on the <code>.cz-sidebar</code>.',
    'The parts: <code>.cz-sidebar-head</code> with a <code>.cz-sidebar-title</code>, one or more <code>.cz-sidebar-body</code> lists of <code>.cz-sidebar-item</code> rows (links or buttons, each an icon or avatar, a <code>span</code> label and an optional <code>.cz-sidebar-count</code>), sections, and a <code>.cz-sidebar-foot</code> at the end.',
    'A section is <code>details.cz-sidebar-section</code> holding a <code>summary.cz-sidebar-heading</code> and its own <code>.cz-sidebar-body</code>. A press on the heading opens it on a spring, its rows arriving in turn, or closes it quicker; while it moves it carries <code>data-opening</code> or <code>data-closing</code>. A press during the motion takes it back from where it got to.',
    'One plate glides under the pointer over the rows and headings, never onto a disabled one. The current row is marked by the page: <code>aria-current="page"</code> on a link, or <code>aria-selected="true"</code> in a list of choices.',
    'Sections and rows added later open and glide like the first ones. The sidebar fires no events of its own: rows are links and buttons, so listen for their clicks.',
  ],
  keyboard: [
    ['Tab', 'Moves through the rows and the section headings, in page order.'],
    [
      'Enter or Space',
      'On a section heading, opens or closes the section at once, as a <code>details</code> does; on a row, follows the link or presses the button.',
    ],
  ],
  accessibility: [
    'Make the sidebar a <code>&lt;nav&gt;</code> named with <code>aria-label</code> when it holds the places of an app.',
    'Sections are native <code>details</code> and <code>summary</code>: each heading is focusable and announced as expanded or collapsed, with no extra ARIA, and without script they still open and close.',
    'Mark the current place with <code>aria-current="page"</code>. A row with <code>aria-disabled="true"</code> looks faded, the plate passes it by, and a press on it goes nowhere, a link included; it stays focusable, so it can still be found.',
    'Give an icon-only row an <code>aria-label</code>; icons inside labelled rows take <code>aria-hidden</code>.',
  ],
  notes: [
    'Keys and reduced motion open and close a section at once. The rows number themselves top to bottom with <code>--cz-row</code>, and within an opening section with <code>--cz-row-local</code>, so they can arrive one after another.',
    'Put the sidebar in a pane of a <a href="/docs/components/split/">split view</a> to let it resize and fold away. For a whole app frame with a rail and a tab bar on phones, use the <a href="/docs/components/app-shell/">app shell</a> instead.',
  ],
  mistakes: [
    'A section without its own <code>.cz-sidebar-body</code> right inside the <code>details</code> opens at once, with no spring; wrap its rows in one.',
    'Marking the current row with a class instead of <code>aria-current</code> leaves the plate and screen readers without it; use <code>aria-current="page"</code>.',
    'In React, a ref on a wrapper instead of the <code>.cz-sidebar</code> itself wires nothing; put the ref on the element with the class.',
  ],
};
