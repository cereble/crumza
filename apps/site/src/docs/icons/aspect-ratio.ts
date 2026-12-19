import type { IconDoc } from '../types.ts';

export const aspectRatio: IconDoc = {
  slug: 'aspect-ratio',
  name: 'Aspect ratio',
  group: 'Media',
  summary: 'Adjusts the proportions of a frame.',
  tags: ['aspect', 'ratio', 'adjusts', 'proportions', 'frame'],
  designs: [
    {
      id: 'aspect-ratio',
      label: 'Aspect ratio',
      motion: 'The frame snaps from landscape to square to portrait, then returns to landscape.',
    },
  ],
};
