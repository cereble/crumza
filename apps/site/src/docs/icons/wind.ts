import type { IconDoc } from '../types.ts';

export const wind: IconDoc = {
  slug: 'wind',
  name: 'Wind',
  group: 'Weather',
  summary: 'Shows a breeze or wind speed.',
  tags: ['wind', 'windy', 'breeze', 'gust', 'air', 'leaf', 'swirl', 'autumn', 'windsock', 'airfield', 'direction'],
  designs: [
    {
      id: 'wind',
      label: 'Wind',
      motion: 'The long gust surges forward, pulling the outer curls along in its wake.',
    },
    {
      id: 'wind-2',
      label: 'Breeze',
      motion: 'A leaf rides the curl of a breeze, tips back and flutters down.',
    },
    {
      id: 'wind-3',
      label: 'Windsock',
      motion: 'The wind lifts the collar first. A ripple travels down the stripes and flicks the tip.',
    },
  ],
};
