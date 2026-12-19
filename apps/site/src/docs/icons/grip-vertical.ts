import type { IconDoc } from '../types.ts';

export const gripVertical: IconDoc = {
  slug: 'grip-vertical',
  name: 'Grip vertical',
  group: 'Actions',
  summary: 'Drag this handle to reorder an item.',
  tags: ['grip', 'vertical', 'drag', 'handle', 'reorder', 'item'],
  designs: [
    {
      id: 'grip-vertical',
      label: 'Grip vertical',
      motion: 'The bottom pair splits, moves to the top, then rolls back.',
    },
  ],
};
