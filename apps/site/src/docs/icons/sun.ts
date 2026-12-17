import type { IconDoc } from '../types.ts';

export const sun: IconDoc = {
  slug: 'sun',
  name: 'Sun',
  group: 'More',
  summary:
    'The sun icon, in 3 designs. Also found as light, day, brightness, theme, sunrise, sunset, horizon, cloud, weather, partly.',
  tags: ['light', 'day', 'brightness', 'theme', 'sunrise', 'sunset', 'horizon', 'cloud', 'weather', 'partly'],
  designs: [
    { id: 'sun', label: 'Sun', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
    { id: 'sun-2', label: 'Sun 2', motion: 'Its 5 parts turn, stretch, fade and draw themselves, each in its turn.' },
    { id: 'sun-3', label: 'Sun 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
