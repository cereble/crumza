import type { IconDoc } from '../types.ts';

export const book: IconDoc = {
  slug: 'book',
  name: 'Book',
  group: 'Education',
  summary: 'Opens a book or reading list.',
  tags: ['book', 'read', 'novel', 'reading', 'stack', 'books', 'pile', 'story', 'fantasy', 'cover'],
  designs: [
    {
      id: 'book',
      label: 'Book',
      motion: 'The cover opens to reveal a swaying ribbon, then closes again.',
    },
    {
      id: 'book-2',
      label: 'Stack of books',
      motion: 'The stack tips upright and the middle book hops before all three settle.',
    },
    {
      id: 'book-3',
      label: 'Storybook',
      motion: 'A page turns and a castle takes the place of the star.',
    },
  ],
};
