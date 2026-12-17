import type { IconDoc } from '../types.ts';

export const search: IconDoc = {
  slug: 'search',
  name: 'Search',
  group: 'Navigation and layout',
  summary: 'Finds something by name. It opens a search field, a command palette or a filter.',
  tags: ['search', 'find', 'magnifier', 'zoom'],
  designs: [
    {
      id: 'search',
      label: 'Search',
      motion: 'The glass sweeps from side to side as if looking, then a glint crosses the lens and a ring pings out.',
    },
    {
      id: 'search-2',
      label: 'Search 2',
      motion: 'A zoom glass with a plus: the lens orbits twice and swells, the plus spins up and a ring pings out.',
    },
    {
      id: 'search-3',
      label: 'Search 3',
      motion: 'Three lines of a list are scanned one after another as the glass dips past them, then a ring pings out.',
    },
  ],
  notes: ['Search 2 doubles as zoom in. Search 3, with its list, suits a search over results already on the screen.'],
};
