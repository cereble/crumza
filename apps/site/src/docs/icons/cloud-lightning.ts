import type { IconDoc } from '../types.ts';

export const cloudLightning: IconDoc = {
  slug: 'cloud-lightning',
  name: 'Cloud lightning',
  group: 'Weather',
  summary: 'Warns of lightning in the forecast.',
  tags: ['cloud', 'lightning', 'storm', 'thunder', 'weather', 'thunderstorm', 'clash', 'bolt', 'strike', 'electric'],
  designs: [
    {
      id: 'cloud-lightning',
      label: 'Cloud lightning',
      motion: 'The cloud rocks as lightning strikes left, then right.',
    },
    {
      id: 'cloud-lightning-2',
      label: 'Thundercloud',
      motion: 'Two clouds trade places as lightning strikes and rain falls.',
    },
    {
      id: 'cloud-lightning-3',
      label: 'Electric cloud',
      motion: 'A bolt splits the cloud and two smaller strikes follow.',
    },
  ],
};
