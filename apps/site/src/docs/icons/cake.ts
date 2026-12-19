import type { IconDoc } from '../types.ts';

export const cake: IconDoc = {
  slug: 'cake',
  name: 'Cake',
  group: 'Food',
  summary: 'Marks a birthday or a celebration.',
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
    {
      id: 'cake',
      label: 'Cake',
      motion: 'A gust blows out the candle, then the flame springs back.',
    },
    {
      id: 'cake-2',
      label: 'Cake slice',
      motion: 'The cherry bounces twice as the slice rocks underneath.',
    },
    {
      id: 'cake-3',
      label: 'Wedding cake',
      motion: 'Three tiers sway in turn and the heart bobs on top.',
    },
  ],
};
