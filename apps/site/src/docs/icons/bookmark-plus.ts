import type { IconDoc } from '../types.ts';

export const bookmarkPlus: IconDoc = {
  slug: 'bookmark-plus',
  name: 'Bookmark plus',
  group: 'Actions',
  summary: 'Adds this page to your bookmarks.',
  tags: ['bookmark', 'plus', 'page', 'bookmarks'],
  designs: [
    {
      id: 'bookmark-plus',
      label: 'Bookmark plus',
      motion: 'The plus folds into a checkmark as the ribbon swings.',
    },
  ],
};
