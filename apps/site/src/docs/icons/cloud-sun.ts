import type { IconDoc } from '../types.ts';

export const cloudSun: IconDoc = {
  slug: 'cloud-sun',
  name: 'Cloud sun',
  group: 'Weather',
  summary: 'Shows sunny intervals in the forecast.',
  tags: ['cloud', 'sun', 'partly', 'cloudy', 'weather', 'dawn', 'crown'],
  designs: [
    {
      id: 'cloud-sun',
      label: 'Cloud sun',
      motion: 'The cloud drifts aside as the sun rises and its rays turn.',
    },
    {
      id: 'cloud-sun-2',
      label: 'Sun behind clouds',
      motion: 'The rays fan out as the sun rises behind the clouds.',
    },
  ],
};
