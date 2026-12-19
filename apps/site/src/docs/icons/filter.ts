import type { IconDoc } from '../types.ts';

export const filter: IconDoc = {
  slug: 'filter',
  name: 'Filter',
  group: 'Status',
  summary: 'Narrows a collection by one or more criteria.',
  tags: ['filter', 'funnel', 'sort', 'refine', 'bars', 'sliders', 'adjust', 'controls'],
  designs: [
    {
      id: 'filter',
      label: 'Filter',
      motion: 'The funnel catches three drops, rocks and releases just one.',
    },
    {
      id: 'filter-2',
      label: 'Filter lines',
      motion: 'The lines part one by one as a bead drops through.',
    },
    {
      id: 'filter-3',
      label: 'Sliders',
      motion: 'The three knobs roll into line, fan out to new settings and spring back one after another.',
    },
  ],
};
