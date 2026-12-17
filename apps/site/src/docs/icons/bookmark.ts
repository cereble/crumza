import type { IconDoc } from '../types.ts';

export const bookmark: IconDoc = {
  slug: 'bookmark',
  name: 'Bookmark',
  group: 'Status, files and other',
  summary:
    'The bookmark icon, in 3 designs. Also found as bookmark, save, favourite, ribbon, check, saved, done, book, reading.',
  tags: ['bookmark', 'save', 'favourite', 'ribbon', 'check', 'saved', 'done', 'book', 'reading'],
  designs: [
    { id: 'bookmark', label: 'Bookmark', motion: 'Its 2 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'bookmark-2',
      label: 'Bookmark 2',
      motion: 'Its 4 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'bookmark-3', label: 'Bookmark 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
