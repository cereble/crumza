import type { IconDoc } from '../types.ts';

export const filter: IconDoc = {
  slug: 'filter',
  name: 'Filter',
  group: 'Status, files and other',
  summary:
    'The filter icon, in 3 designs. Also found as filter, funnel, sort, refine, bars, sliders, adjust, controls.',
  tags: ['filter', 'funnel', 'sort', 'refine', 'bars', 'sliders', 'adjust', 'controls'],
  designs: [
    { id: 'filter', label: 'Filter', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'filter-2', label: 'Filter 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'filter-3', label: 'Filter 3', motion: 'Its 9 parts slide and stretch, each in its turn.' },
  ],
};
