import type { IconDoc } from '../types.ts';

export const cloudSnow: IconDoc = {
  slug: 'cloud-snow',
  name: 'Cloud snow',
  group: 'Weather',
  summary: 'Shows snow in the forecast.',
  tags: ['cloud', 'snow', 'snowy', 'weather', 'winter', 'snowfall', 'drift', 'snowflake', 'frost', 'freeze'],
  designs: [
    {
      id: 'cloud-snow',
      label: 'Cloud snow',
      motion: 'A gust rocks the cloud, then the snow crystal sways as smaller flakes fall past it.',
    },
    {
      id: 'cloud-snow-2',
      label: 'Snow showers',
      motion: 'A breeze carries three flakes down in waves as a snowdrift rolls beneath them.',
    },
    {
      id: 'cloud-snow-3',
      label: 'Snow crystal',
      motion: 'Six ice needles grow in pairs, then recede as the crystal drifts.',
    },
  ],
};
