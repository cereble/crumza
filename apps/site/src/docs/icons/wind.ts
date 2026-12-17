import type { IconDoc } from '../types.ts';

export const wind: IconDoc = {
  slug: 'wind',
  name: 'Wind',
  group: 'Nature and weather',
  summary:
    'The wind icon, in 3 designs. Also found as wind, windy, breeze, gust, air, leaf, swirl, autumn, windsock, airfield, direction.',
  tags: ['wind', 'windy', 'breeze', 'gust', 'air', 'leaf', 'swirl', 'autumn', 'windsock', 'airfield', 'direction'],
  designs: [
    { id: 'wind', label: 'Wind', motion: 'Its 7 parts slide, stretch, fade and draw themselves, each in its turn.' },
    {
      id: 'wind-2',
      label: 'Wind 2',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'wind-3', label: 'Wind 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
