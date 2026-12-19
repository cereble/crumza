import type { IconDoc } from '../types.ts';

export const shapes: IconDoc = {
  slug: 'shapes',
  name: 'Shapes',
  group: 'Design',
  summary: 'Inserts a basic shape on the canvas.',
  tags: ['shapes', 'geometry', 'circle', 'square', 'triangle', 'overlap', 'combine', 'grid', 'shuffle'],
  designs: [
    {
      id: 'shapes',
      label: 'Shapes',
      motion: 'The square takes the top spot as the circle rolls underneath.',
    },
    {
      id: 'shapes-2',
      label: 'Overlap',
      motion: 'The circle rolls across the square, then nudges the triangle upward.',
    },
    {
      id: 'shapes-3',
      label: 'Shape collection',
      motion: 'The pieces tip into a diamond, then spring back into a grid.',
    },
  ],
};
