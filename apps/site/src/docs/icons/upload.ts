import type { IconDoc } from '../types.ts';

export const upload: IconDoc = {
  slug: 'upload',
  name: 'Upload',
  group: 'Actions',
  summary: 'Sends a file from this device.',
  tags: ['upload', 'import', 'send', 'cloud', 'arrow up', 'sync', 'box', 'export'],
  designs: [
    {
      id: 'upload',
      label: 'Upload',
      motion: 'A file springs out of the tray and follows the arrow up.',
    },
    {
      id: 'upload-2',
      label: 'Cloud upload',
      motion: 'Two arrowheads rise in sequence. The cloud lifts with each one.',
    },
    {
      id: 'upload-3',
      label: 'Export file',
      motion: 'The arrow dips and shoots up, lifting the box behind it.',
    },
  ],
};
