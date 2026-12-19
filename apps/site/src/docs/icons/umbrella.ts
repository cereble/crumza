import type { IconDoc } from '../types.ts';

export const umbrella: IconDoc = {
  slug: 'umbrella',
  name: 'Umbrella',
  group: 'Weather',
  summary: 'Shows protection from rain or other risks.',
  tags: ['umbrella', 'rain', 'weather', 'protection', 'insurance', 'scalloped', 'twirl', 'parasol', 'beach'],
  designs: [
    {
      id: 'umbrella',
      label: 'Umbrella',
      motion: 'The umbrella springs open and flicks a drop of rain off each side.',
    },
    {
      id: 'umbrella-2',
      label: 'Compact umbrella',
      motion: 'The hook slides in as the umbrella rocks under two raindrops.',
    },
    {
      id: 'umbrella-3',
      label: 'Parasol',
      motion: 'The striped parasol tips in a gust and settles back into the sand.',
    },
  ],
};
