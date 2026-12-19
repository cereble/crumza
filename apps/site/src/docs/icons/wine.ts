import type { IconDoc } from '../types.ts';

export const wine: IconDoc = {
  slug: 'wine',
  name: 'Wine',
  group: 'Food',
  summary: 'Shows a wine list or a place to have a drink.',
  tags: ['wine', 'glass', 'drink', 'alcohol', 'bar', 'bottle', 'cork', 'uncork', 'cheers', 'toast', 'clink'],
  designs: [
    {
      id: 'wine',
      label: 'Wine',
      motion: 'Wine sweeps up the sides as the glass swirls.',
    },
    {
      id: 'wine-2',
      label: 'Bottle',
      motion: 'The bottle rocks, then the cork pops free between two sprays of fizz.',
    },
    {
      id: 'wine-3',
      label: 'Toast',
      motion: 'Two glasses clink twice as the wine sloshes inside.',
    },
  ],
};
