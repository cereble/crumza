import type { IconDoc } from '../types.ts';

export const refresh: IconDoc = {
  slug: 'refresh',
  name: 'Refresh',
  group: 'Actions and editing',
  summary: 'The refresh icon, in 2 designs. Also found as reload, sync, update, retry, double, cycle, repeat, loop.',
  tags: ['reload', 'sync', 'update', 'retry', 'double', 'cycle', 'repeat', 'loop'],
  designs: [
    { id: 'refresh', label: 'Refresh', motion: 'Its 2 parts turn, stretch and fade, each in its turn.' },
    { id: 'refresh-2', label: 'Refresh 2', motion: 'Its 3 parts slide, turn and stretch, each in its turn.' },
  ],
};
