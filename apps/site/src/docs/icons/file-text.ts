import type { IconDoc } from '../types.ts';

export const fileText: IconDoc = {
  slug: 'file-text',
  name: 'File text',
  group: 'Files',
  summary: 'Opens a text document.',
  tags: ['file', 'text', 'document'],
  designs: [
    {
      id: 'file-text',
      label: 'File text',
      motion: 'The page tilts as the lines indent to reveal two bullets.',
    },
  ],
};
