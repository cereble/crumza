import type { IconDoc } from '../types.ts';

export const userStar: IconDoc = {
  slug: 'user-star',
  name: 'User star',
  group: 'People',
  summary: 'Marks a favourite contact.',
  tags: ['user', 'star', 'favourite', 'contact'],
  designs: [
    {
      id: 'user-star',
      label: 'User star',
      motion: 'The star lifts to reveal a ribbon and the person takes a bow.',
    },
  ],
};
