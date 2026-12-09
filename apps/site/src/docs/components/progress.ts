import type { ComponentDoc } from '../types.ts';

export const progress: ComponentDoc = {
  slug: 'progress',
  name: 'Progress',
  group: 'Feedback',
  summary:
    'How far along something is. The bar moves on a spring and turns green when it is done; while the end is unknown, it slides across.',
  examples: [
    {
      html: `
<div class="cz-progress" role="progressbar" aria-label="Uploading invoices" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" style="--cz-value: 0.4"><i></i></div>`,
      react: `
import { Progress } from './crumza/components/progress';

export function Example() {
  return <Progress value={40} label="Uploading invoices" />;
}`,
      layout: 'stack',
    },
    {
      title: 'Unknown end',
      description:
        'Without a value, a short fill slides across the track until there is one. The value attributes are left out.',
      html: `
<div class="cz-progress" role="progressbar" aria-label="Loading invoices" data-indeterminate><i></i></div>`,
      react: `
import { Progress } from './crumza/components/progress';

export function Example() {
  return <Progress label="Loading invoices" />;
}`,
      layout: 'stack',
    },
    {
      title: 'Done',
      description: 'At 100 the fill turns to the success colour, whatever its tone.',
      html: `
<div class="cz-progress" role="progressbar" aria-label="Upload" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" data-done style="--cz-value: 1"><i></i></div>`,
      react: `
import { Progress } from './crumza/components/progress';

export function Example() {
  return <Progress value={100} label="Upload" />;
}`,
      layout: 'stack',
    },
    {
      title: 'Tones',
      description:
        'The fill follows <code>data-tone</code>, set on the bar or on anything around it: warning for storage that is nearly full, neutral for a quiet count.',
      html: `
<div class="cz-progress" role="progressbar" aria-label="Storage used" aria-valuenow="92" aria-valuemin="0" aria-valuemax="100" data-tone="warning" style="--cz-value: 0.92"><i></i></div>
<div class="cz-progress" role="progressbar" aria-label="Seats taken" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" data-tone="neutral" style="--cz-value: 0.6"><i></i></div>`,
      react: `
import { Progress } from './crumza/components/progress';

export function Example() {
  return (
    <>
      <Progress value={92} label="Storage used" data-tone="warning" />
      <Progress value={60} label="Seats taken" data-tone="neutral" />
    </>
  );
}`,
      layout: 'stack',
    },
  ],
  props: [
    {
      name: 'value',
      html: '--cz-value',
      values: '0 to 100; leave it out while the end is unknown',
      description:
        'How far along. In React, a value past either end is held at that end. In HTML, <code>--cz-value</code> runs from 0 to 1.',
    },
    {
      name: 'label',
      html: 'aria-label',
      values: 'Text',
      description: 'What is loading, read out to screen readers.',
    },
  ],
  html: [
    'Set <code>--cz-value</code>, from 0 to 1, and <code>aria-valuenow</code>, from 0 to 100, together: the fill moves to the new value on a spring. Add <code>data-done</code> at 100.',
    'While the end is unknown, leave out <code>--cz-value</code> and the <code>aria-value</code> attributes, and add <code>data-indeterminate</code>.',
    'Progress needs no script: it is a stylesheet, with a React component that writes these attributes for you.',
  ],
  accessibility: [
    'It has <code>role="progressbar"</code>, with <code>aria-valuenow</code>, <code>aria-valuemin</code> and <code>aria-valuemax</code> while the value is known.',
    'Name it with <code>label</code>, or <code>aria-label</code> in HTML: what is loading.',
    'With less motion, an unknown wait fades in and out across the whole track instead of sliding, so it never reads as a part done.',
  ],
};
