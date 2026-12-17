import type { IconDoc } from '../types.ts';

export const flag: IconDoc = {
  slug: 'flag',
  name: 'Flag',
  group: 'Miscellaneous and engagement',
  summary:
    'The flag icon, in 3 designs. Also found as flag, report, goal, milestone, pennant, triangle, marker, banner, wave, hoist.',
  tags: ['flag', 'report', 'goal', 'milestone', 'pennant', 'triangle', 'marker', 'banner', 'wave', 'hoist'],
  designs: [
    { id: 'flag', label: 'Flag', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'flag-2', label: 'Flag 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'flag-3',
      label: 'Flag 3',
      motion: 'Its 5 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
