import type { IconDoc } from '../types.ts';

export const ship: IconDoc = {
  slug: 'ship',
  name: 'Ship',
  group: 'Travel',
  summary: 'Shows a ferry, a cruise or a shipping route.',
  tags: ['ship', 'boat', 'cruise', 'ferry', 'sea', 'sailboat', 'yacht', 'sail', 'bow', 'vessel', 'voyage'],
  designs: [
    {
      id: 'ship',
      label: 'Ship',
      motion: 'The ferry rides over a wave and rocks back to an even keel.',
    },
    {
      id: 'ship-2',
      label: 'Sailing',
      motion: 'The sails catch the wind and the bow lifts over a wave.',
    },
    {
      id: 'ship-3',
      label: 'Boat',
      motion: 'The boat climbs a swell, tips forward and settles as the wake rolls past.',
    },
  ],
};
