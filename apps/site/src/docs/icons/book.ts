import type { IconDoc } from '../types.ts';

export const book: IconDoc = {
  slug: 'book',
  name: 'Book',
  group: 'Education and knowledge',
  summary:
    'The book icon, in 3 designs. Also found as book, read, novel, reading, stack, books, pile, story, fantasy, cover.',
  tags: ['book', 'read', 'novel', 'reading', 'stack', 'books', 'pile', 'story', 'fantasy', 'cover'],
  designs: [
    { id: 'book', label: 'Book', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'book-2', label: 'Book 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'book-3', label: 'Book 3', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
