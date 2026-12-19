import type { IconDoc } from '../types.ts';

export const pizza: IconDoc = {
  slug: 'pizza',
  name: 'Pizza',
  group: 'Food',
  summary: 'Finds a pizzeria or orders a slice.',
  tags: ['pizza', 'slice', 'food', 'italian', 'whole', 'pie', 'cheese', 'box', 'delivery', 'takeaway'],
  designs: [
    {
      id: 'pizza',
      label: 'Pizza',
      motion: 'The slice tips up and two strands of cheese stretch and spring back.',
    },
    {
      id: 'pizza-2',
      label: 'Pizza pie',
      motion: 'A slice rocks on its own as the pizza turns, then slips back into place.',
    },
    {
      id: 'pizza-3',
      label: 'Pizza box',
      motion: 'The carton flicks a slice into the air and catches it with a small bounce.',
    },
  ],
};
