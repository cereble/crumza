import type { IconDoc } from '../types.ts';

export const check: IconDoc = {
  slug: 'check',
  name: 'Check',
  group: 'Actions',
  summary: 'Marks an item as complete.',
  tags: ['check', 'tick', 'done', 'success', 'confirm', 'circle', 'round', 'double', 'read', 'all'],
  designs: [
    {
      id: 'check',
      label: 'Check',
      motion: 'The check tucks in, presses down and flicks its long stroke upward.',
    },
    {
      id: 'check-2',
      label: 'Check circle',
      motion: 'The checkmark turns into a clock that ticks twice before snapping back.',
    },
    {
      id: 'check-3',
      label: 'Checks',
      motion: 'The two checkmarks dart forward in turn, each trailing two short lines.',
    },
  ],
};
