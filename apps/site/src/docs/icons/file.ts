import type { IconDoc } from '../types.ts';

export const file: IconDoc = {
  slug: 'file',
  name: 'File',
  group: 'Status, files and other',
  summary: 'The file icon, in 2 designs. Also found as file, document, page, paper, dog-ear.',
  tags: ['file', 'document', 'page', 'paper', 'dog-ear'],
  designs: [
    { id: 'file', label: 'File', motion: 'Its 4 parts slide, turn, stretch and draw themselves, each in its turn.' },
    {
      id: 'file-2',
      label: 'File 2',
      motion: 'Its 6 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
