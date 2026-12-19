import type { IconDoc } from '../types.ts';

export const library: IconDoc = {
  slug: 'library',
  name: 'Library',
  group: 'Education',
  summary: 'Browses a saved collection of books or resources.',
  tags: [
    'library',
    'books',
    'shelf',
    'collection',
    'read',
    'bookcase',
    'bookshelf',
    'shelves',
    'building',
    'institution',
    'archive',
  ],
  designs: [
    {
      id: 'library',
      label: 'Library',
      motion: 'The leaning book straightens and the others spring up in turn.',
    },
    {
      id: 'library-2',
      label: 'Bookshelf',
      motion: 'The leaning books straighten as the rows slide in opposite directions.',
    },
    {
      id: 'library-3',
      label: 'Public library',
      motion: 'The columns rise in turn, tipping the open book above them.',
    },
  ],
};
