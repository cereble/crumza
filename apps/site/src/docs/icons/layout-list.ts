import type { IconDoc } from '../types.ts';

export const layoutList: IconDoc = {
  slug: 'layout-list',
  name: 'Layout list',
  group: 'Interface and layout',
  summary:
    'The layout list icon, in 3 designs. Also found as layout, list, rows, items, feed, bullets, reorder, card, loading.',
  tags: ['layout', 'list', 'rows', 'items', 'feed', 'bullets', 'reorder', 'card', 'loading'],
  designs: [
    { id: 'layout-list', label: 'Layout list', motion: 'Its 5 parts slide, stretch and fade, each in its turn.' },
    {
      id: 'layout-list-2',
      label: 'Layout list 2',
      motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'layout-list-3',
      label: 'Layout list 3',
      motion: 'Its 8 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
