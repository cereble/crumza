import type { IconDoc } from '../types.ts';

export const fileCode: IconDoc = {
  slug: 'file-code',
  name: 'File code',
  group: 'Files',
  summary: 'Opens a source file.',
  tags: ['file', 'code', 'source'],
  designs: [
    {
      id: 'file-code',
      label: 'File code',
      motion: 'The opening bracket folds into a cursor. The other hops over it to form a terminal prompt.',
    },
  ],
};
