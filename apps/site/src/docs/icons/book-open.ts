import type { IconDoc } from '../types.ts';

export const bookOpen: IconDoc = {
  slug: 'book-open',
  name: 'Book open',
  group: 'Education',
  summary: 'Opens a chapter, guide or lesson.',
  tags: [
    'book-open',
    'open',
    'read',
    'pages',
    'study',
    'fly',
    'imagine',
    'story',
    'text',
    'lesson',
    'chapter',
    'bookmark',
  ],
  designs: [
    {
      id: 'book-open',
      label: 'Book open',
      motion: 'A page turns from right to left and the cover gently rebounds.',
    },
    {
      id: 'book-open-2',
      label: 'Flying pages',
      motion: 'A star bobs above the pages as they flap like wings.',
    },
    {
      id: 'book-open-3',
      label: 'Reading',
      motion: 'A bookmark drops into place as the lines shift to make room.',
    },
  ],
};
