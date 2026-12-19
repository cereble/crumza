import type { IconDoc } from '../types.ts';

export const bookmark: IconDoc = {
  slug: 'bookmark',
  name: 'Bookmark',
  group: 'Status',
  summary: 'Keeps a place for later.',
  tags: ['bookmark', 'save', 'favourite', 'ribbon', 'check', 'saved', 'done', 'book', 'reading'],
  designs: [
    {
      id: 'bookmark',
      label: 'Bookmark',
      motion: 'A down arrow lands in the ribbon and folds into a check to confirm the save.',
    },
    {
      id: 'bookmark-2',
      label: 'Bookmark check',
      motion: 'The check steps down as two lines appear on the ribbon.',
    },
    {
      id: 'bookmark-3',
      label: 'Book ribbon',
      motion: 'The cover lifts and the ribbon slides down as the book closes.',
    },
  ],
};
