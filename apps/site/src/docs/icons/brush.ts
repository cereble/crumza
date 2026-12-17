import type { IconDoc } from '../types.ts';

export const brush: IconDoc = {
  slug: 'brush',
  name: 'Brush',
  group: 'Design and creativity',
  summary:
    'The brush icon, in 3 designs. Also found as brush, paint, decorate, wall, coat, roller, paint-roller, tin, bucket, can.',
  tags: ['brush', 'paint', 'decorate', 'wall', 'coat', 'roller', 'paint-roller', 'tin', 'bucket', 'can'],
  designs: [
    { id: 'brush', label: 'Brush', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'brush-2', label: 'Brush 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'brush-3',
      label: 'Brush 3',
      motion: 'Its 7 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
