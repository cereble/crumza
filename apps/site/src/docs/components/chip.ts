import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

/** The check every chip holds before its label; it slides in while the chip is on. */
const CHECK =
  '<svg class="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

export const chip: ComponentDoc = {
  slug: 'chip',
  name: 'Chip',
  group: 'Actions',
  summary:
    'A small toggle, mostly for filters. Its brand colour grows from where it was pressed, or from the centre after a key, and a check slides in.',
  examples: [
    {
      html: `
<button type="button" class="cz-chip" aria-pressed="true">${CHECK}Open</button>
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}Assigned to me</button>
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}Overdue</button>`,
      react: `
import { Chip } from './crumza/components/chip';

export function Example() {
  return (
    <>
      <Chip defaultPressed>Open</Chip>
      <Chip>Assigned to me</Chip>
      <Chip>Overdue</Chip>
    </>
  );
}`,
    },
    {
      title: 'Kept by the parent',
      description:
        'To filter a list, keep the choice in the parent with <code>pressed</code> and <code>onPressedChange</code>. In plain HTML, follow <code>cz:press</code>.',
      html: `
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}Bug</button>
<button type="button" class="cz-chip" aria-pressed="true">${CHECK}Design</button>
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}Billing</button>`,
      react: `
import { useState } from 'react';
import { Chip } from './crumza/components/chip';

const LABELS = ['Bug', 'Design', 'Billing'];

export function Example() {
  const [chosen, setChosen] = useState<readonly string[]>(['Design']);
  const choose = (label: string, on: boolean): void =>
    setChosen((list) => (on ? [...list, label] : list.filter((other) => other !== label)));
  return (
    <>
      {LABELS.map((label) => (
        <Chip key={label} pressed={chosen.includes(label)} onPressedChange={(on) => choose(label, on)}>
          {label}
        </Chip>
      ))}
    </>
  );
}`,
    },
    {
      title: 'With an icon',
      description: 'An icon before the label is drawn at 14 px. When the chip turns on, the check slides in before it.',
      html: `
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}${svg('user')}Assigned to me</button>
<button type="button" class="cz-chip" aria-pressed="false">${CHECK}${svg('pin')}Pinned</button>`,
      react: `
import { Chip } from './crumza/components/chip';

export function Example() {
  return (
    <>
      <Chip>
        ${jsx('user')}
        Assigned to me
      </Chip>
      <Chip>
        ${jsx('pin')}
        Pinned
      </Chip>
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'pressed',
      html: 'aria-pressed',
      values: 'true, false',
      description: 'Whether the chip is on, when the parent keeps it.',
    },
    {
      name: 'defaultPressed',
      html: 'aria-pressed',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts on, when it keeps its own state.',
    },
    {
      name: 'onPressedChange',
      html: '',
      values: '<code>(pressed: boolean) =&gt; void</code>',
      description: 'Called with the new state. In plain HTML, follow <code>cz:press</code>.',
    },
  ],
  html: [
    'Each press flips <code>aria-pressed</code> and fires <code>cz:press</code> on the chip, bubbling, with <code>{ pressed }</code> in its detail.',
    'Start every chip with <code>aria-pressed</code> set, and the check, <code>&lt;svg class="cz-chip-check"&gt;</code>, before its label.',
    '<code>chip(root)</code> wires one chip, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Enter or Space', 'Turns the chip on or off. After a key, the fill grows from the centre.'],
    ['Tab', 'Moves focus to the next chip; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code> with <code>aria-pressed</code>, so it is announced as a toggle button, pressed or not.',
    'The check is hidden from assistive technology; the label names the chip.',
    'In forced colours, such as Windows High Contrast, a chip that is on takes the system highlight.',
  ],
};
