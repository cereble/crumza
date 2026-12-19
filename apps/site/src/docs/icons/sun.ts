import type { IconDoc } from '../types.ts';

export const sun: IconDoc = {
  slug: 'sun',
  name: 'Sun',
  group: 'Weather',
  summary: 'Adjusts brightness or switches to the light theme.',
  tags: ['light', 'day', 'brightness', 'theme', 'sunrise', 'sunset', 'horizon', 'cloud', 'weather', 'partly'],
  designs: [
    {
      id: 'sun',
      label: 'Sun',
      motion: 'The sun tilts aside to reveal a crescent, then covers it again.',
    },
    {
      id: 'sun-2',
      label: 'Sunrise',
      motion: 'The sun lifts out of the waves, revealing a wider fan of rays as the water rolls back.',
    },
    {
      id: 'sun-3',
      label: 'Sun and cloud',
      motion: 'The sun arcs behind a drifting cloud and peeks out on the other side.',
    },
  ],
};
