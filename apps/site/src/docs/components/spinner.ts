import type { ComponentDoc } from '../types.ts';

export const spinner: ComponentDoc = {
  slug: 'spinner',
  name: 'Spinner',
  group: 'Feedback',
  summary:
    'Shows that something is loading. An arc turns and breathes, and it waits a moment before it shows, so quick loads never flash.',
  examples: [
    {
      html: `
<svg class="cz-spinner" viewBox="0 0 24 24" role="status" aria-label="Loading invoices"><circle cx="12" cy="12" r="9"/></svg>`,
      react: `
import { Spinner } from './crumza/components/spinner';

export function Example() {
  return <Spinner label="Loading invoices" />;
}`,
    },
    {
      title: 'Sizes',
      description: 'Medium is 16 px and large 24 px.',
      html: `
<svg class="cz-spinner" viewBox="0 0 24 24" role="status" aria-label="Loading"><circle cx="12" cy="12" r="9"/></svg>
<svg class="cz-spinner" data-size="lg" viewBox="0 0 24 24" role="status" aria-label="Loading"><circle cx="12" cy="12" r="9"/></svg>`,
      react: `
import { Spinner } from './crumza/components/spinner';

export function Example() {
  return (
    <>
      <Spinner />
      <Spinner size="lg" />
    </>
  );
}`,
    },
  ],
  props: [
    { name: 'size', html: 'data-size', values: 'md (16 px), lg (24 px)', fallback: 'md' },
    {
      name: 'label',
      html: 'aria-label',
      values: 'Text',
      fallback: 'Loading',
      description: 'What is loading, read out to screen readers.',
    },
  ],
  accessibility: [
    'It has <code>role="status"</code> and a name in <code>aria-label</code>: Loading, unless <code>label</code> says what is loading. In HTML, write both.',
    'With less motion, the arc turns and breathes more slowly; the short fade-in stays as it is.',
  ],
  notes: [
    'It fades in after a fifth of a second, so a load that ends sooner never shows it.',
    'A busy <a href="/docs/components/button/">button</a> draws its own spinner: set its state to busy rather than putting a spinner inside it.',
  ],
};
