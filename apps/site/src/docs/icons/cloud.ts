import type { IconDoc } from '../types.ts';

export const cloud: IconDoc = {
  slug: 'cloud',
  name: 'Cloud',
  group: 'Weather',
  summary: 'Shows an overcast sky or a file stored in the cloud.',
  tags: ['cloud', 'weather', 'rain', 'storage', 'sun', 'partly', 'forecast', 'cloudy', 'overcast', 'clouds'],
  designs: [
    {
      id: 'cloud',
      label: 'Cloud',
      motion: 'The cloud tips up and sends down three slanting drops, each with a little splash.',
    },
    {
      id: 'cloud-2',
      label: 'Partly cloudy',
      motion: 'The sun arcs over a drifting cloud and peeks out on the other side.',
    },
    {
      id: 'cloud-3',
      label: 'Clouds',
      motion: 'The smaller cloud glides over the larger one and drifts back.',
    },
  ],
};
