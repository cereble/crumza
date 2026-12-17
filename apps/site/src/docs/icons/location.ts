import type { IconDoc } from '../types.ts';

export const location: IconDoc = {
  slug: 'location',
  name: 'Location',
  group: 'More',
  summary:
    'The location icon, in 3 designs. Also found as location, pin, map, place, address, locate, crosshair, gps, marker, pushpin, spot.',
  tags: ['location', 'pin', 'map', 'place', 'address', 'locate', 'crosshair', 'gps', 'marker', 'pushpin', 'spot'],
  designs: [
    { id: 'location', label: 'Location', motion: 'Its 4 parts slide, stretch and fade, each in its turn.' },
    { id: 'location-2', label: 'Location 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'location-3', label: 'Location 3', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
