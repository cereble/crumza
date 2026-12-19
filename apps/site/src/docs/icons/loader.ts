import type { IconDoc } from '../types.ts';

export const loader: IconDoc = {
  slug: 'loader',
  name: 'Loader',
  group: 'Status',
  summary: 'Shows work in progress.',
  tags: ['loading', 'spinner', 'progress', 'wait', 'busy', 'arcs'],
  designs: [
    {
      id: 'loader',
      label: 'Loader',
      motion: 'A bead and two arcs take turns surging ahead, then close the gap behind each other.',
    },
    {
      id: 'loader-3',
      label: 'Orbit',
      motion:
        'The rings turn in opposite directions. When their gaps line up, the dot slips out, rides the rim and returns.',
    },
  ],
};
