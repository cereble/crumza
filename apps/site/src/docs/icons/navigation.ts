import type { IconDoc } from '../types.ts';

export const navigation: IconDoc = {
  slug: 'navigation',
  name: 'Navigation',
  group: 'Transportation and travel',
  summary:
    'The navigation icon, in 3 designs. Also found as navigation, gps, pointer, heading, direction, compass, north, needle, route, path, trip.',
  tags: ['navigation', 'gps', 'pointer', 'heading', 'direction', 'compass', 'north', 'needle', 'route', 'path', 'trip'],
  designs: [
    { id: 'navigation', label: 'Navigation', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'navigation-2',
      label: 'Navigation 2',
      motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'navigation-3',
      label: 'Navigation 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
