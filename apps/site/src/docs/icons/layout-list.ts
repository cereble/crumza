import type { IconDoc } from '../types.ts';

export const layoutList: IconDoc = {
  slug: 'layout-list',
  name: 'Layout list',
  group: 'Layout',
  summary: 'Arranges items in a list.',
  tags: ['layout', 'list', 'rows', 'items', 'feed', 'bullets', 'reorder', 'card', 'chart', 'columns'],
  designs: [
    {
      id: 'layout-list',
      label: 'Layout list',
      motion: 'The squares hop over their lines, then return in reverse order.',
    },
    {
      id: 'layout-list-2',
      label: 'Rows',
      motion: 'The rows split into six tiles, then snap back together.',
    },
    {
      id: 'layout-list-3',
      label: 'List card',
      motion: 'The bullets join into a baseline as the rows turn into chart columns.',
    },
  ],
};
