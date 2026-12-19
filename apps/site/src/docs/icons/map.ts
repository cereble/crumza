import type { IconDoc } from '../types.ts';

export const map: IconDoc = {
  slug: 'map',
  name: 'Map',
  group: 'Places',
  summary: 'Opens a map of the surrounding area.',
  tags: ['map', 'folded', 'atlas', 'directions', 'treasure', 'trail', 'mark', 'scroll', 'chart', 'route'],
  designs: [
    {
      id: 'map',
      label: 'Map',
      motion: 'The map folds in from the right, then fans open one panel at a time.',
    },
    {
      id: 'map-2',
      label: 'Map marker',
      motion: 'The X opens into an arrow, traces a winding trail and closes again.',
    },
    {
      id: 'map-3',
      label: 'Scroll',
      motion: 'The scroll rolls up and opens again to reveal a compass needle.',
    },
  ],
};
