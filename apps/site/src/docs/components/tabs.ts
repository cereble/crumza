import type { ComponentDoc } from '../types.ts';

export const tabs: ComponentDoc = {
  slug: 'tabs',
  name: 'Tabs',
  group: 'Navigation',
  summary:
    'Move between sections of one page. A highlight follows the pointer and settles on the selected tab as its panel appears.',
  examples: [
    {
      layout: 'stack',
      html: `
<div>
  <div class="cz-tabs-list" role="tablist" aria-label="Project">
    <button type="button" class="cz-tab" role="tab" id="tabs-overview" aria-controls="tabs-overview-panel" aria-selected="true">Overview</button>
    <button type="button" class="cz-tab" role="tab" id="tabs-activity" aria-controls="tabs-activity-panel" aria-selected="false" tabindex="-1">Activity</button>
    <button type="button" class="cz-tab" role="tab" id="tabs-members" aria-controls="tabs-members-panel" aria-selected="false" tabindex="-1">Members</button>
    <button type="button" class="cz-tab" role="tab" id="tabs-settings" aria-controls="tabs-settings-panel" aria-selected="false" tabindex="-1">Settings</button>
  </div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-overview-panel" aria-labelledby="tabs-overview">Twelve open tasks, three due this week.</div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-activity-panel" aria-labelledby="tabs-activity" hidden>Asha Rao moved two tasks to done an hour ago.</div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-members-panel" aria-labelledby="tabs-members" hidden>Five members, two of them guests.</div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-settings-panel" aria-labelledby="tabs-settings" hidden>Name, visibility and archive.</div>
</div>`,
      react: `
import { Tab, Tabs, TabsList, TabsPanel } from './crumza/components/tabs';

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project">
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="settings">Settings</Tab>
      </TabsList>
      <TabsPanel value="overview">Twelve open tasks, three due this week.</TabsPanel>
      <TabsPanel value="activity">Asha Rao moved two tasks to done an hour ago.</TabsPanel>
      <TabsPanel value="members">Five members, two of them guests.</TabsPanel>
      <TabsPanel value="settings">Name, visibility and archive.</TabsPanel>
    </Tabs>
  );
}`,
    },
    {
      title: 'Kept by the parent',
      description:
        'Pass <code>value</code> and <code>onValueChange</code> to keep the chosen tab in your own state. In plain HTML, <code>cz:change</code> fires on the list with the chosen tab.',
      layout: 'stack',
      html: `
<div>
  <div class="cz-tabs-list" role="tablist" aria-label="Invoices">
    <button type="button" class="cz-tab" role="tab" id="tabs-open" aria-controls="tabs-open-panel" aria-selected="true">Open</button>
    <button type="button" class="cz-tab" role="tab" id="tabs-paid" aria-controls="tabs-paid-panel" aria-selected="false" tabindex="-1">Paid</button>
    <button type="button" class="cz-tab" role="tab" id="tabs-drafts" aria-controls="tabs-drafts-panel" aria-selected="false" tabindex="-1">Drafts</button>
  </div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-open-panel" aria-labelledby="tabs-open">Three invoices are waiting, the oldest from 2 November.</div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-paid-panel" aria-labelledby="tabs-paid" hidden>Forty invoices paid this year.</div>
  <div class="cz-tabs-panel" role="tabpanel" id="tabs-drafts-panel" aria-labelledby="tabs-drafts" hidden>Two drafts, both from Mira Kale.</div>
</div>`,
      react: `
import { useState } from 'react';
import { Tab, Tabs, TabsList, TabsPanel } from './crumza/components/tabs';

export function Example() {
  const [tab, setTab] = useState('open');
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList aria-label="Invoices">
        <Tab value="open">Open</Tab>
        <Tab value="paid">Paid</Tab>
        <Tab value="drafts">Drafts</Tab>
      </TabsList>
      <TabsPanel value="open">Three invoices are waiting, the oldest from 2 November.</TabsPanel>
      <TabsPanel value="paid">Forty invoices paid this year.</TabsPanel>
      <TabsPanel value="drafts">Two drafts, both from Mira Kale.</TabsPanel>
    </Tabs>
  );
}`,
    },
  ],
  props: [
    { name: 'value', html: '', values: "a tab's value", description: 'The chosen tab, when the parent keeps it.' },
    {
      name: 'defaultValue',
      html: 'aria-selected="true"',
      values: "a tab's value",
      description:
        'The tab chosen at first, when the tabs keep their own choice. Left out, or naming no tab that can be chosen, the first tab that can be chosen is: when left out, already in the server render and the first render, read from the <code>Tab</code> elements written inside <code>Tabs</code>. In plain HTML, the chosen tab carries it.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value) => void',
      description:
        'Called with the value of the tab just chosen. Not called for the first tab, chosen at mount for want of a <code>defaultValue</code>, while the tabs keep their own choice.',
    },
    {
      name: 'activation',
      html: 'data-activation',
      values: 'automatic, manual',
      fallback: 'automatic',
      description:
        'Automatic chooses a tab as the arrow keys reach it; manual waits for Enter or Space. In plain HTML, <code>data-activation="manual"</code> on the list.',
    },
    {
      name: 'value (Tab, TabsPanel)',
      html: 'aria-controls',
      values: 'text',
      description: "A tab and its panel share a value. In plain HTML the tab names its panel's id in aria-controls.",
    },
  ],
  html: [
    'Each tab is a <code>&lt;button&gt;</code> with <code>role="tab"</code> and <code>aria-controls</code> naming its panel. The chosen tab has <code>aria-selected="true"</code>; the others have <code>aria-selected="false"</code> and <code>tabindex="-1"</code>, and their panels are <code>hidden</code>.',
    '<code>enhance()</code> wires every <code>.cz-tabs-list</code>. <code>tabs(list)</code> wires one and returns a function that undoes it.',
    'Choosing a tab fires <code>cz:change</code> on the list, with <code>{ tab }</code>: the chosen tab.',
    'A tab with <code>aria-disabled="true"</code> (or <code>disabled</code>) is never chosen, by a press or the keys, which pass over it. <code>aria-disabled</code> keeps it focusable, so it can still be found. React does the same.',
    'Tabs added to the list later are chosen like the first ones; the behaviour reads the list each time.',
  ],
  keyboard: [
    [
      'Arrow Left or Arrow Right',
      'Moves to the previous or next tab, wrapping round and passing over disabled tabs, and chooses it. On a right-to-left page the keys swap.',
    ],
    ['Home or End', 'Moves to the first or last tab and chooses it.'],
    [
      'Enter or Space',
      'Chooses the focused tab. With manual activation, the other keys only move focus and wait for this.',
    ],
    ['Tab', 'Leaves the list: only the chosen tab is a Tab stop.'],
  ],
  accessibility: [
    'The list has <code>role="tablist"</code>, each tab <code>role="tab"</code> with <code>aria-selected</code> and <code>aria-controls</code>, and each panel <code>role="tabpanel"</code>, labelled by its tab. In React the ids are made for you.',
    'Give the list an <code>aria-label</code> that names what the tabs switch between.',
  ],
  notes: [
    '<code>Tabs</code> holds the choice. <code>TabsList</code> holds the <code>Tab</code> buttons, and each <code>TabsPanel</code> matches a <code>Tab</code> by its value.',
    'A narrow panel moves a few pixels in the direction of the selected tab, mirrored on a right-to-left page. A wide panel settles vertically to keep columns aligned. Keyboard selection and reduced motion show the panel immediately.',
  ],
  mistakes: [
    'A controlled <code>Tabs</code> whose <code>value</code> names no tab asks for the first tab that can be chosen through <code>onValueChange</code>; keep the value in state so it lands.',
    '<code>Tabs</code> with <code>value</code> and no <code>onValueChange</code> that sets it never change tab; keep the value in state, or use <code>defaultValue</code>.',
    'A <code>TabsPanel</code> shows only while the chosen <code>Tab</code> has its <code>value</code>, so a panel whose value no tab shares never shows; give each tab and its panel the same value.',
    'In plain HTML, the behaviour does not set the first state: a tab that is not chosen needs <code>tabindex="-1"</code> and its panel <code>hidden</code> in the markup, or every tab is a Tab stop and every panel shows until the first choice.',
    'In plain HTML, a tab switches nothing until <code>enhance()</code> runs, and then only the panel whose <code>id</code> its <code>aria-controls</code> names; check each pair of ids.',
  ],
};
