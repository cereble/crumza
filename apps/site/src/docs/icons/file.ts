import type { IconDoc } from '../types.ts';

export const file: IconDoc = {
  slug: 'file',
  name: 'File',
  group: 'Files',
  summary: 'Represents a file.',
  tags: ['file', 'document', 'page', 'paper', 'dog-ear'],
  designs: [
    {
      id: 'file',
      label: 'File',
      motion: 'The page tilts as a heading and signature appear, then settles upright.',
    },
    {
      id: 'file-2',
      label: 'Document',
      motion: 'Three lines of text swing upright into a chart, then settle back.',
    },
  ],
};
