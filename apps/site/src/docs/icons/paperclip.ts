import type { IconDoc } from '../types.ts';

export const paperclip: IconDoc = {
  slug: 'paperclip',
  name: 'Paperclip',
  group: 'Communication',
  summary: 'Attaches a file.',
  tags: ['paperclip', 'attach', 'attachment', 'clip', 'file', 'diagonal', 'wire', 'document', 'clipped'],
  designs: [
    {
      id: 'paperclip',
      label: 'Paperclip',
      motion: 'The clip flips upright, catches a sheet and springs free as the paper slips away.',
    },
    {
      id: 'paperclip-2',
      label: 'Attachment',
      motion: 'The wire uncoils into a link, pulls taut and clips back together.',
    },
    {
      id: 'paperclip-3',
      label: 'Attached file',
      motion: 'The clasp slides across the page as two lines of text join into a check.',
    },
  ],
};
