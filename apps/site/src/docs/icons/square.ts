import type { IconDoc } from '../types.ts';

export const square: IconDoc = {
  slug: 'square',
  name: 'Square',
  group: 'Design',
  summary: 'Draws a square with continuous corners.',
  tags: ['square', 'draws', 'continuous', 'corners'],
  designs: [
    {
      id: 'square',
      label: 'Square',
      motion: 'The square opens into four corners, then closes in two steps.',
    },
  ],
};
