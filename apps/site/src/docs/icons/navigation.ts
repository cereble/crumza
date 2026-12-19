import type { IconDoc } from '../types.ts';

export const navigation: IconDoc = {
  slug: 'navigation',
  name: 'Navigation',
  group: 'Places',
  summary: 'Starts navigation in the direction you face.',
  tags: ['navigation', 'gps', 'pointer', 'heading', 'direction', 'compass', 'north', 'needle', 'route', 'path', 'trip'],
  designs: [
    {
      id: 'navigation',
      label: 'Navigation',
      motion: 'The pointer turns northeast and darts ahead, leaving a short trail.',
    },
    {
      id: 'navigation-2',
      label: 'Needle',
      motion: 'The compass tilts as the needle swings west and finds northeast.',
    },
    {
      id: 'navigation-3',
      label: 'Route',
      motion: 'The pointer backs up, rounds the bend and leaves a trail.',
    },
  ],
};
