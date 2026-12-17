import type { IconDoc } from '../types.ts';

export const mountain: IconDoc = {
  slug: 'mountain',
  name: 'Mountain',
  group: 'Nature and weather',
  summary:
    'The mountain icon, in 3 designs. Also found as mountain, peak, hill, landscape, trail, climb, hike, sunrise, valley, range.',
  tags: ['mountain', 'peak', 'hill', 'landscape', 'trail', 'climb', 'hike', 'sunrise', 'valley', 'range'],
  designs: [
    {
      id: 'mountain',
      label: 'Mountain',
      motion: 'Its 4 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'mountain-2',
      label: 'Mountain 2',
      motion: 'Its 3 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'mountain-3', label: 'Mountain 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
