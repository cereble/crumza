import type { IconDoc } from '../types.ts';

export const pizza: IconDoc = {
  slug: 'pizza',
  name: 'Pizza',
  group: 'Food and lifestyle',
  summary:
    'The pizza icon, in 3 designs. Also found as pizza, slice, food, italian, whole, pie, cheese, box, delivery, takeaway.',
  tags: ['pizza', 'slice', 'food', 'italian', 'whole', 'pie', 'cheese', 'box', 'delivery', 'takeaway'],
  designs: [
    { id: 'pizza', label: 'Pizza', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'pizza-2', label: 'Pizza 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'pizza-3', label: 'Pizza 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
