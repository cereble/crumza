import type { IconDoc } from '../types.ts';

export const search: IconDoc = {
  slug: 'search',
  name: 'Search',
  group: 'Navigation',
  summary: 'Finds a match in a collection.',
  tags: ['search', 'find', 'magnifier', 'zoom'],
  designs: [
    {
      id: 'search',
      label: 'Search',
      motion: 'Two lines inside the lens snap together to form a checkmark.',
    },
    {
      id: 'search-2',
      label: 'Zoom in',
      motion: 'The plus opens into crosshairs as the lens swings into focus.',
    },
    {
      id: 'search-3',
      label: 'Search list',
      motion: 'The lens scans the list and the middle row becomes a checkmark.',
    },
  ],
  notes: ['Search 2 doubles as zoom in. Search 3, with its list, suits a search over results already on the screen.'],
};
