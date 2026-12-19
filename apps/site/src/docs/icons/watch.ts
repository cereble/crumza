import type { IconDoc } from '../types.ts';

export const watch: IconDoc = {
  slug: 'watch',
  name: 'Watch',
  group: 'Devices',
  summary: 'Opens a watch face or wearable settings.',
  tags: ['watch', 'face', 'wearable', 'settings'],
  designs: [
    {
      id: 'watch',
      label: 'Watch',
      motion: 'The crown pulls out and the hands wind back twenty minutes before resetting.',
    },
  ],
};
