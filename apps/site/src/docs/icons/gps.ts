import type { IconDoc } from '../types.ts';

export const gps: IconDoc = {
  slug: 'gps',
  name: 'GPS',
  group: 'Places',
  summary: 'Centres the map on your location.',
  tags: ['gps', 'centres', 'map', 'location'],
  designs: [
    {
      id: 'gps',
      label: 'GPS',
      motion: 'The crosshairs track the moving dot, then draw in as it centres.',
    },
  ],
};
