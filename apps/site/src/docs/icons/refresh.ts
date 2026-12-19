import type { IconDoc } from '../types.ts';

export const refresh: IconDoc = {
  slug: 'refresh',
  name: 'Refresh',
  group: 'Actions',
  summary: 'Reloads the latest content.',
  tags: ['reload', 'sync', 'update', 'retry', 'double', 'cycle', 'repeat', 'loop'],
  designs: [
    {
      id: 'refresh',
      label: 'Refresh',
      motion: 'The arrow winds back, sweeps clockwise and springs into place.',
    },
    {
      id: 'refresh-2',
      label: 'Sync',
      motion: 'The top arrow pulls back and springs right, then its partner shoots left.',
    },
  ],
};
