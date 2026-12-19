import type { IconDoc } from '../types.ts';

export const mountain: IconDoc = {
  slug: 'mountain',
  name: 'Mountain',
  group: 'Nature',
  summary: 'Marks a peak or a hiking trail.',
  tags: ['mountain', 'peak', 'hill', 'landscape', 'trail', 'climb', 'hike', 'sunrise', 'valley', 'range'],
  designs: [
    {
      id: 'mountain',
      label: 'Mountain',
      motion: 'The mountain rises and the snow cap spreads down both slopes.',
    },
    {
      id: 'mountain-2',
      label: 'Summit trail',
      motion: 'The view follows the winding trail up to a flag on the summit.',
    },
    {
      id: 'mountain-3',
      label: 'Sunset peaks',
      motion: 'The peaks glide past as sunset gives way to a crescent moon.',
    },
  ],
};
