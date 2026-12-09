import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const stat: ComponentDoc = {
  slug: 'stat',
  name: 'Stat',
  group: 'Display',
  summary:
    'A number that leads a dashboard. It counts up the first time it comes into view, its change sits beside it, and its line draws itself in.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-stat">
  <span class="cz-stat-label">Revenue this month</span>
  <div class="cz-stat-row">
    <span class="cz-stat-value" data-value="48210" data-prefix="$">$0</span>
    <span class="cz-badge cz-stat-delta" data-tone="success">${svg('arrow-up')}12%</span>
  </div>
  <svg class="cz-spark" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
    <path class="cz-spark-area" d="M0 30 L12.5 25.76 L25 27.18 L37.5 20.12 L50 21.53 L62.5 14.47 L75 15.88 L87.5 8.82 L100 6 L100 36 L0 36 Z"/>
    <path class="cz-spark-line" pathLength="1" d="M0 30 L12.5 25.76 L25 27.18 L37.5 20.12 L50 21.53 L62.5 14.47 L75 15.88 L87.5 8.82 L100 6"/>
  </svg>
</div>`,
      react: `
import { Stat } from './crumza/components/stat';

export function Example() {
  return (
    <Stat
      label="Revenue this month"
      value={48210}
      prefix="$"
      change={{ text: '12%', tone: 'success' }}
      trend={[31, 34, 33, 38, 37, 42, 41, 46, 48]}
    />
  );
}`,
    },
    {
      title: 'Going down',
      description:
        'The arrow says which way the number went; the tone says whether that is good. Fewer failed payments is good news, so the arrow points down in the success tone.',
      layout: 'stack',
      html: `
<div class="cz-stat">
  <span class="cz-stat-label">Failed payments</span>
  <div class="cz-stat-row">
    <span class="cz-stat-value" data-value="2.4" data-places="1" data-suffix="%">0.0%</span>
    <span class="cz-badge cz-stat-delta" data-tone="success" data-trend="down">${svg('arrow-up')}0.3%</span>
  </div>
  <svg class="cz-spark" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
    <path class="cz-spark-area" d="M0 8.18 L12.5 12.55 L25 6 L37.5 16.91 L50 14.73 L62.5 25.64 L75 21.27 L87.5 27.82 L100 30 L100 36 L0 36 Z"/>
    <path class="cz-spark-line" pathLength="1" d="M0 8.18 L12.5 12.55 L25 6 L37.5 16.91 L50 14.73 L62.5 25.64 L75 21.27 L87.5 27.82 L100 30"/>
  </svg>
</div>`,
      react: `
import { Stat } from './crumza/components/stat';

export function Example() {
  return (
    <Stat
      label="Failed payments"
      value={2.4}
      places={1}
      suffix="%"
      change={{ text: '0.3%', tone: 'success', trend: 'down' }}
      trend={[3.4, 3.2, 3.5, 3, 3.1, 2.6, 2.8, 2.5, 2.4]}
    />
  );
}`,
    },
    {
      title: 'Live values',
      description:
        'With no change and no line, a stat is its label and number. In React, a new <code>value</code> counts on from the number on screen.',
      layout: 'stack',
      html: `
<div class="cz-stat">
  <span class="cz-stat-label">Online now</span>
  <div class="cz-stat-row"><span class="cz-stat-value" data-value="214">0</span></div>
</div>`,
      react: `
import { useEffect, useState } from 'react';
import { Stat } from './crumza/components/stat';

export function Example() {
  const [online, setOnline] = useState(214);
  useEffect(() => {
    const updates = new EventSource('/api/online');
    updates.onmessage = (event) => setOnline(Number(event.data));
    return () => updates.close();
  }, []);
  return <Stat label="Online now" value={online} />;
}`,
    },
  ],
  props: [
    { name: 'label', html: '.cz-stat-label', values: 'ReactNode', description: 'What the number is.' },
    {
      name: 'value',
      html: 'data-value',
      values: 'number',
      description:
        'The number. It counts up from zero the first time it comes into view, and in React on from there when it changes.',
    },
    { name: 'prefix', html: 'data-prefix', values: 'string', description: 'Written before the number, such as $.' },
    { name: 'suffix', html: 'data-suffix', values: 'string', description: 'Written after the number, such as %.' },
    { name: 'places', html: 'data-places', values: '0 to 20', fallback: '0', description: 'Decimal places.' },
    {
      name: 'change',
      html: '.cz-stat-delta',
      values: '{ text, tone, trend }',
      description:
        'The change beside the number: a badge whose tone says good or bad, its arrow pointing the way it went.',
    },
    { name: 'text (change)', html: '', values: 'ReactNode', description: 'How far the number moved, such as 12%.' },
    {
      name: 'tone (change)',
      html: 'data-tone',
      values: 'primary, neutral, success, warning, danger, info',
      fallback: 'primary',
      description: 'Whether the change is good or bad.',
    },
    {
      name: 'trend (change)',
      html: 'data-trend',
      values: 'up, down',
      fallback: 'up',
      description: 'Which way the number went: the arrow points up, or down.',
    },
    {
      name: 'trend',
      html: '.cz-spark',
      values: 'number[]',
      description: 'Points for the line under the number, oldest first. It draws itself in with the count.',
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-stat</code>. The first time half of it is in view, it counts <code>.cz-stat-value</code> from 0 to its <code>data-value</code> and sets <code>data-shown</code>, which draws the line in.',
    '<code>data-prefix</code>, <code>data-suffix</code> and <code>data-places</code> go on <code>.cz-stat-value</code> and shape every step of the count. Write the starting text yourself, such as <code>$0</code>, as React does.',
    '<code>stat(root)</code> wires one stat and returns a function that undoes it. The count runs once; to count on to a new number later, call <code>countTo(element, to, { format })</code> from <a href="/docs/motion/">lib/motion</a> on the value.',
    'The line is markup you write: a path in a 100 by 36 box, x from 0 to 100 and y from 30 at the lowest point to 6 at the highest. The area under it is the same path closed with <code>L100 36 L0 36 Z</code>. React works both out from <code>trend</code>.',
  ],
  accessibility: [
    'The label, the number and the change are plain text, read in order. The arrow and the line are hidden from assistive technology.',
    'A screen reader hears the change as its text alone, and its tone is colour alone. Where up or down, or good or bad, matters, say it in words too: a word in a <code>cz-sr</code> span is read out but not seen.',
    'The number is not a live region, so the count is not read out as it runs.',
    'When the system asks for less motion, the number lands at once.',
  ],
  notes: [
    'The number is set in the display size with tabular figures, so its digits keep their width as it counts.',
    "Numbers are written in the reader's own format, by <code>toLocaleString</code>: 48,210 in English, 48.210 in German.",
    "The change is a badge, so the CLI adds badge with stat. The line takes the stat's tone: primary, unless the stat has a <code>data-tone</code> of its own.",
  ],
};
