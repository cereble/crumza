import type { IconDoc } from '../types.ts';

export const fileCheck: IconDoc = {
  slug: 'file-check',
  name: 'File check',
  group: 'Files',
  summary: 'Marks a document as approved.',
  tags: ['file', 'check', 'document', 'approved'],
  designs: [
    {
      id: 'file-check',
      label: 'File check',
      motion: 'The check stamps the page and the heading bounces.',
    },
  ],
};
