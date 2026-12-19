import type { IconDoc } from '../types.ts';

export const ban: IconDoc = {
  slug: 'ban',
  name: 'Ban',
  group: 'Status',
  summary: 'Marks a restricted action.',
  tags: ['ban', 'restricted', 'action'],
  designs: [
    {
      id: 'ban',
      label: 'Ban',
      motion: 'The bar swings upright to block a dot, then snaps back.',
    },
  ],
};
