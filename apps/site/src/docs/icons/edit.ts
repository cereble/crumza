import type { IconDoc } from '../types.ts';

export const edit: IconDoc = {
  slug: 'edit',
  name: 'Edit',
  group: 'Actions',
  summary: 'Changes a field or writes a note.',
  tags: ['edit', 'pencil', 'write', 'compose', 'square', 'nib', 'pen', 'ink'],
  designs: [
    {
      id: 'edit',
      label: 'Edit',
      motion: 'The pencil pulls a second dash across the page, then lifts.',
    },
    {
      id: 'edit-2',
      label: 'Edit square',
      motion: 'The pencil marks the page with a tick and lifts away.',
    },
    {
      id: 'edit-3',
      label: 'Pen nib',
      motion: 'The nib tilts, draws a short line and lifts off the page.',
    },
  ],
};
