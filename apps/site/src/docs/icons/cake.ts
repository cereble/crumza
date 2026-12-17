import type { IconDoc } from '../types.ts';

export const cake: IconDoc = {
  slug: 'cake',
  name: 'Cake',
  group: 'Food and lifestyle',
  summary:
    'The cake icon, in 3 designs. Also found as cake, birthday, party, dessert, candles, slice, cherry, piece, tiers, wedding, celebration.',
  tags: [
    'cake',
    'birthday',
    'party',
    'dessert',
    'candles',
    'slice',
    'cherry',
    'piece',
    'tiers',
    'wedding',
    'celebration',
  ],
  designs: [
    { id: 'cake', label: 'Cake', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'cake-2',
      label: 'Cake 2',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'cake-3', label: 'Cake 3', motion: 'Its 5 parts slide, stretch and fade, each in its turn.' },
  ],
};
