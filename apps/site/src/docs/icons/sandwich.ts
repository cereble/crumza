import type { IconDoc } from '../types.ts';

export const sandwich: IconDoc = {
  slug: 'sandwich',
  name: 'Sandwich',
  group: 'Food and lifestyle',
  summary:
    'The sandwich icon, in 3 designs. Also found as sandwich, lunch, snack, bread, food, triangle, wedge, half, sub, baguette, roll.',
  tags: ['sandwich', 'lunch', 'snack', 'bread', 'food', 'triangle', 'wedge', 'half', 'sub', 'baguette', 'roll'],
  designs: [
    { id: 'sandwich', label: 'Sandwich', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'sandwich-2', label: 'Sandwich 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'sandwich-3',
      label: 'Sandwich 3',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
