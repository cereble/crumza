import type { IconDoc } from '../types.ts';

export const forum: IconDoc = {
  slug: 'forum',
  name: 'Forum',
  group: 'Communication',
  summary: 'Opens a discussion with multiple replies.',
  tags: ['forum', 'discussion', 'multiple', 'replies'],
  designs: [
    {
      id: 'forum',
      label: 'Forum',
      motion: 'The first bubble leans in, then slides aside as a reply appears in the second.',
    },
  ],
};
