import type { IconDoc } from '../types.ts';

export const check: IconDoc = {
  slug: 'check',
  name: 'Check',
  group: 'Actions and editing',
  summary:
    'The check icon, in 3 designs. Also found as check, tick, done, success, confirm, circle, round, double, read, all.',
  tags: ['check', 'tick', 'done', 'success', 'confirm', 'circle', 'round', 'double', 'read', 'all'],
  designs: [
    { id: 'check', label: 'Check', motion: 'Its 4 parts turn, stretch, fade and draw themselves, each in its turn.' },
    {
      id: 'check-2',
      label: 'Check 2',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'check-3',
      label: 'Check 3',
      motion: 'Its 5 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
