import type { IconDoc } from '../types.ts';

export const location: IconDoc = {
  slug: 'location',
  name: 'Location',
  group: 'Places',
  summary: 'Marks a place on a map.',
  tags: ['location', 'pin', 'map', 'place', 'address', 'locate', 'crosshair', 'gps', 'marker', 'pushpin', 'spot'],
  designs: [
    {
      id: 'location',
      label: 'Location',
      motion: 'The marker hops between stops, leaving a dotted trail.',
    },
    {
      id: 'location-2',
      label: 'Crosshairs',
      motion: 'The crosshairs follow the point to three locations, then settle at the centre.',
    },
    {
      id: 'location-3',
      label: 'Pin on ground',
      motion: 'The pin tilts back, lifts off and lands on a line that flexes beneath it.',
    },
  ],
};
