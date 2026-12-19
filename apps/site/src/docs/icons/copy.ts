import type { IconDoc } from '../types.ts';

export const copy: IconDoc = {
  slug: 'copy',
  name: 'Copy',
  group: 'Actions',
  summary: 'Copies the current selection.',
  tags: ['copy', 'duplicate', 'clone', 'clipboard', 'copied', 'paste', 'board', 'files', 'pages', 'stack'],
  designs: [
    {
      id: 'copy',
      label: 'Copy',
      motion: 'The sheets press together, then fan apart as a check lands on the copy.',
    },
    {
      id: 'copy-2',
      label: 'Clipboard',
      motion: 'The clip lifts and snaps down as the first line splits into two.',
    },
    {
      id: 'copy-3',
      label: 'Duplicate text',
      motion: 'The pages fan open and three lines roll down the copy, one after another.',
    },
  ],
};
