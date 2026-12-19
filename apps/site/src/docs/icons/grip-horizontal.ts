import type { IconDoc } from '../types.ts';

export const gripHorizontal: IconDoc = {
  slug: 'grip-horizontal',
  name: 'Grip horizontal',
  group: 'Actions',
  summary: 'Drag this handle to reorder an item.',
  tags: ['grip', 'horizontal', 'drag', 'handle', 'reorder', 'item'],
  designs: [
    {
      id: 'grip-horizontal',
      label: 'Grip horizontal',
      motion: 'The rightmost dots sweep past both columns, then glide back.',
    },
  ],
};
