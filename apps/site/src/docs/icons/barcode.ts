import type { IconDoc } from '../types.ts';

export const barcode: IconDoc = {
  slug: 'barcode',
  name: 'Barcode',
  group: 'Shopping',
  summary: 'Scans an item identifier.',
  tags: ['barcode', 'scans', 'item', 'identifier'],
  designs: [
    {
      id: 'barcode',
      label: 'Barcode',
      motion: 'The frame opens, a scan line passes down the bars and the corners lock back in.',
    },
  ],
};
