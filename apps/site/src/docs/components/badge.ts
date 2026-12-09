import type { ComponentDoc } from '../types.ts';

export const badge: ComponentDoc = {
  slug: 'badge',
  name: 'Badge',
  group: 'Display',
  summary: 'A short status in a word or two: soft by default, solid when it must stand out. A new badge pops in.',
  examples: [
    {
      html: `
<span class="cz-badge">New</span>
<span class="cz-badge" data-tone="neutral">Draft</span>
<span class="cz-badge" data-tone="success">Paid</span>
<span class="cz-badge" data-tone="warning">Due soon</span>
<span class="cz-badge" data-tone="danger">Overdue</span>
<span class="cz-badge" data-tone="info">Synced</span>`,
      react: `
import { Badge } from './crumza/components/badge';

export function Example() {
  return (
    <>
      <Badge>New</Badge>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="success">Paid</Badge>
      <Badge tone="warning">Due soon</Badge>
      <Badge tone="danger">Overdue</Badge>
      <Badge tone="info">Synced</Badge>
    </>
  );
}`,
    },
    {
      title: 'Solid',
      description: 'Solid fills the badge with its tone, for a label that must stand out from the rest.',
      html: `
<span class="cz-badge" data-variant="solid">New</span>
<span class="cz-badge" data-variant="solid" data-tone="neutral">Draft</span>
<span class="cz-badge" data-variant="solid" data-tone="success">Paid</span>
<span class="cz-badge" data-variant="solid" data-tone="warning">Due soon</span>
<span class="cz-badge" data-variant="solid" data-tone="danger">Overdue</span>
<span class="cz-badge" data-variant="solid" data-tone="info">Synced</span>`,
      react: `
import { Badge } from './crumza/components/badge';

export function Example() {
  return (
    <>
      <Badge variant="solid">New</Badge>
      <Badge variant="solid" tone="neutral">Draft</Badge>
      <Badge variant="solid" tone="success">Paid</Badge>
      <Badge variant="solid" tone="warning">Due soon</Badge>
      <Badge variant="solid" tone="danger">Overdue</Badge>
      <Badge variant="solid" tone="info">Synced</Badge>
    </>
  );
}`,
    },
  ],
  props: [
    { name: 'variant', html: 'data-variant', values: 'soft, solid', fallback: 'soft' },
    {
      name: 'tone',
      html: 'data-tone',
      values: 'primary, neutral, success, warning, danger, info',
      fallback: 'primary',
    },
  ],
  accessibility: [
    'A plain <code>&lt;span&gt;</code> with no role: it reads as its words.',
    'Let the words carry the status; the tone only repeats it.',
    'In forced colours, such as Windows High Contrast, it draws a hairline edge.',
  ],
  notes: [
    'A badge pops in when it is added to the page; under reduced motion it only fades in. When its tone changes, as a status moves from due to paid, its colours ease across.',
  ],
};
