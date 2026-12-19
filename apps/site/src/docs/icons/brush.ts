import type { IconDoc } from '../types.ts';

export const brush: IconDoc = {
  slug: 'brush',
  name: 'Brush',
  group: 'Design',
  summary: 'Applies a coat of paint or a texture.',
  tags: ['brush', 'paint', 'decorate', 'wall', 'coat', 'roller', 'paint-roller', 'tin', 'bucket', 'can'],
  designs: [
    {
      id: 'brush',
      label: 'Brush',
      motion: 'The brush sweeps right and lifts, leaving a fresh swatch of paint.',
    },
    {
      id: 'brush-2',
      label: 'Roller',
      motion: 'The handle swings as the roller lays down paint and a drop falls.',
    },
    {
      id: 'brush-3',
      label: 'Paint can',
      motion: 'The handle rocks the can as paint rolls over the rim.',
    },
  ],
};
