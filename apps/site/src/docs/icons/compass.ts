import type { IconDoc } from '../types.ts';

export const compass: IconDoc = {
  slug: 'compass',
  name: 'Compass',
  group: 'Places',
  summary: 'Finds a bearing on the map.',
  tags: ['compass', 'finds', 'bearing', 'map'],
  designs: [
    {
      id: 'compass',
      label: 'Compass',
      motion: 'The needle swings past the dial marker, catches it at northwest and settles back on northeast.',
    },
  ],
};
