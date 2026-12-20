import type { ComponentDoc } from '../types.ts';

export const breadcrumbs: ComponentDoc = {
  slug: 'breadcrumbs',
  name: 'Breadcrumbs',
  group: 'Navigation',
  summary:
    'Shows where a page sits. Quiet links that ink on hover, small chevrons between them, and the current page in ink.',
  examples: [
    {
      html: `
<nav class="cz-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="#harbor">Harbor</a></li>
    <li><a href="#billing">Billing</a></li>
    <li><a href="#invoices">Invoices</a></li>
    <li><span aria-current="page">Invoice 2041</span></li>
  </ol>
</nav>`,
      react: `
import { Breadcrumbs } from './crumza/components/breadcrumbs';

export function Example() {
  return (
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[
        { label: 'Harbor', href: '#harbor' },
        { label: 'Billing', href: '#billing' },
        { label: 'Invoices', href: '#invoices' },
        { label: 'Invoice 2041' },
      ]}
    />
  );
}`,
    },
    {
      title: 'A step without a page',
      description:
        'An item without <code>href</code> is plain text, for a level that has no page of its own. The last item is always the current page.',
      html: `
<nav class="cz-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="#harbor">Harbor</a></li>
    <li><span>Settings</span></li>
    <li><span aria-current="page">Members</span></li>
  </ol>
</nav>`,
      react: `
import { Breadcrumbs } from './crumza/components/breadcrumbs';

export function Example() {
  return (
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: 'Harbor', href: '#harbor' }, { label: 'Settings' }, { label: 'Members' }]}
    />
  );
}`,
    },
  ],
  props: [
    {
      name: 'items',
      html: '&lt;li&gt;',
      values: '{ label, href }[]',
      description:
        'The trail from the top down. The last item is the current page and is never a link; another item without <code>href</code> is plain text.',
    },
    {
      name: 'aria-label',
      html: 'aria-label',
      values: 'words',
      description: 'The name of the navigation, in your language, such as Breadcrumb. Required in React.',
    },
  ],
  keyboard: [
    ['Tab', 'Moves between the links. The current page is text, not a stop.'],
    ['Enter', 'Follows the focused link.'],
  ],
  accessibility: [
    'A <code>&lt;nav&gt;</code> named by its <code>aria-label</code>, holding an ordered list.',
    'The current page is text with <code>aria-current="page"</code>, never a link.',
    'The chevrons are drawn by the stylesheet, so they are not read out.',
    'Focus shows the way hover does, as a wash, with no ring.',
  ],
  notes: ['On a right-to-left page the chevrons point the other way.'],
};
