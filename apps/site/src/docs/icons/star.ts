import type { IconDoc } from '../types.ts';

export const star: IconDoc = {
  slug: 'star',
  name: 'Star',
  group: 'Status, files and other',
  summary:
    'The star icon, in 3 designs. Also found as star, favourite, rating, bookmark, sparkles, magic, shine, shooting, comet, wish.',
  tags: ['star', 'favourite', 'rating', 'bookmark', 'sparkles', 'magic', 'shine', 'shooting', 'comet', 'wish'],
  designs: [
    { id: 'star', label: 'Star', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
    { id: 'star-2', label: 'Star 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'star-3',
      label: 'Star 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
