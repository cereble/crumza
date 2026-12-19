import type { IconDoc } from '../types.ts';

export const star: IconDoc = {
  slug: 'star',
  name: 'Star',
  group: 'Status',
  summary: 'Highlights a favourite.',
  tags: ['star', 'favourite', 'rating', 'bookmark', 'sparkles', 'magic', 'shine', 'shooting', 'comet', 'wish'],
  designs: [
    {
      id: 'star',
      label: 'Star',
      motion: 'Two glints cross the star as it tips and springs back.',
    },
    {
      id: 'star-2',
      label: 'Twinkle',
      motion: 'Two sparks bob in turn as the larger star flashes twice.',
    },
    {
      id: 'star-3',
      label: 'Shooting star',
      motion: 'The star pulls back and darts ahead of three curved trails.',
    },
  ],
};
