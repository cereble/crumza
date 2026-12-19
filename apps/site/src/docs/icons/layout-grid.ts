import type { IconDoc } from '../types.ts';

export const layoutGrid: IconDoc = {
  slug: 'layout-grid',
  name: 'Layout grid',
  group: 'Layout',
  summary: 'Arranges items in a grid.',
  tags: ['layout', 'grid', 'tiles', 'gallery', 'apps', 'puzzle', 'shuffle', 'cells', 'table'],
  designs: [
    {
      id: 'layout-grid',
      label: 'Layout grid',
      motion: 'The tiles pull apart as two bars meet to form a plus.',
    },
    {
      id: 'layout-grid-2',
      label: 'Mosaic',
      motion: 'The dot weaves between three sliding tiles, then traces its path back.',
    },
    {
      id: 'layout-grid-3',
      label: 'Grid window',
      motion: 'Opposite panes expand in turn to reveal two lines of text.',
    },
  ],
};
