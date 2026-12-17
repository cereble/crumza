import type { IconDoc } from '../types.ts';

export const layoutGrid: IconDoc = {
  slug: 'layout-grid',
  name: 'Layout grid',
  group: 'Interface and layout',
  summary:
    'The layout grid icon, in 3 designs. Also found as layout, grid, tiles, gallery, apps, puzzle, shuffle, cells, table.',
  tags: ['layout', 'grid', 'tiles', 'gallery', 'apps', 'puzzle', 'shuffle', 'cells', 'table'],
  designs: [
    { id: 'layout-grid', label: 'Layout grid', motion: 'Its 10 parts turn, stretch and fade, each in its turn.' },
    {
      id: 'layout-grid-2',
      label: 'Layout grid 2',
      motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'layout-grid-3',
      label: 'Layout grid 3',
      motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.',
    },
  ],
};
