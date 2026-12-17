import type { IconDoc } from '../types.ts';

export const map: IconDoc = {
  slug: 'map',
  name: 'Map',
  group: 'Transportation and travel',
  summary:
    'The map icon, in 3 designs. Also found as map, folded, atlas, directions, treasure, trail, mark, scroll, chart, route.',
  tags: ['map', 'folded', 'atlas', 'directions', 'treasure', 'trail', 'mark', 'scroll', 'chart', 'route'],
  designs: [
    { id: 'map', label: 'Map', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'map-2',
      label: 'Map 2',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'map-3',
      label: 'Map 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
