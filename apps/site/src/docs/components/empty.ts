import { jsx, svg } from '../icons.ts';
import { styleValue } from '../reference.ts';
import type { ComponentDoc } from '../types.ts';

export const empty: ComponentDoc = {
  slug: 'empty',
  name: 'Empty state',
  group: 'Feedback',
  summary: 'Says what is missing and what to do next. Its parts rise in one after another when it appears.',
  examples: [
    {
      layout: 'block',
      html: `
<div class="cz-empty">
  <span class="cz-empty-icon">${svg('search')}</span>
  <span class="cz-empty-title">No invoices match</span>
  <span class="cz-empty-text">Nothing was sent to Mira Kale this month. Try another month or clear the filters.</span>
  <div class="cz-empty-actions">
    <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-size="sm">Clear filters</button>
  </div>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Empty } from './crumza/components/empty';

export function Example() {
  return (
    <Empty
      icon={${jsx('search')}}
      title="No invoices match"
      text="Nothing was sent to Mira Kale this month. Try another month or clear the filters."
      actions={
        <Button variant="soft" tone="neutral" size="sm">
          Clear filters
        </Button>
      }
    />
  );
}`,
    },
    {
      title: 'A first step',
      description: 'Before there is anything to show, say what will be here and offer the way to start.',
      layout: 'block',
      html: `
<div class="cz-empty">
  <span class="cz-empty-icon">${svg('folder')}</span>
  <span class="cz-empty-title">No projects yet</span>
  <span class="cz-empty-text">A project keeps the files, tasks and people for one piece of work in Harbor.</span>
  <div class="cz-empty-actions">
    <button type="button" class="cz-button" data-variant="solid" data-icon-motion="turn">${svg('plus')}New project</button>
    <button type="button" class="cz-button" data-variant="soft" data-tone="neutral">Import</button>
  </div>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Empty } from './crumza/components/empty';

export function Example() {
  return (
    <Empty
      icon={${jsx('folder')}}
      title="No projects yet"
      text="A project keeps the files, tasks and people for one piece of work in Harbor."
      actions={
        <>
          <Button motion="turn">
            ${jsx('plus')}
            New project
          </Button>
          <Button variant="soft" tone="neutral">
            Import
          </Button>
        </>
      }
    />
  );
}`,
    },
    {
      title: 'Words only',
      description:
        'Every part is optional. A title and a line of text make a quiet note in a list that is empty for now.',
      layout: 'block',
      html: `
<div class="cz-empty">
  <span class="cz-empty-title">No messages</span>
  <span class="cz-empty-text">When Asha or Jon writes to you, it shows up here.</span>
</div>`,
      react: `
import { Empty } from './crumza/components/empty';

export function Example() {
  return <Empty title="No messages" text="When Asha or Jon writes to you, it shows up here." />;
}`,
    },
  ],
  props: [
    {
      name: 'icon',
      html: '.cz-empty-icon',
      values: 'ReactNode',
      description: 'A picture of what is missing, usually an icon.',
    },
    { name: 'title', html: '.cz-empty-title', values: 'ReactNode', description: 'What is missing, in a few words.' },
    { name: 'text', html: '.cz-empty-text', values: 'ReactNode', description: 'Why, and what would fill it.' },
    {
      name: 'actions',
      html: '.cz-empty-actions',
      values: 'ReactNode',
      description: 'What to do next: a button or two.',
    },
    { name: 'children', html: '', values: 'ReactNode', description: 'Anything more, after the actions.' },
  ],
  html: ['An empty state is the stylesheet alone, with no script: its parts rise in each time it is shown.'],
  accessibility: [
    'It has no role of its own: screen readers read its title, text and buttons in order, as part of the page.',
    'The icon is decoration. Hide it from assistive technology with <code>aria-hidden="true"</code>, as the icons here are.',
    'When the system asks for less motion, the parts fade in where they stand.',
  ],
  notes: [
    `Up to four parts rise in turn, ${styleValue('core/tokens.css', '--cz-beat')} apart, in the order they come. In React, a new <code>key</code> shows it afresh, so the entrance plays again, for example after the filters change.`,
    'Its text keeps to about 36 characters a line, however wide the empty state is.',
  ],
};
