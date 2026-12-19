import type { IconDoc } from '../types.ts';

export const printer: IconDoc = {
  slug: 'printer',
  name: 'Printer',
  group: 'Devices',
  summary: 'Sends a document to print.',
  tags: ['printer', 'sends', 'document', 'print'],
  designs: [
    {
      id: 'printer',
      label: 'Printer',
      motion: 'The print head makes two passes as the paper feeds through and the text appears.',
    },
  ],
};
