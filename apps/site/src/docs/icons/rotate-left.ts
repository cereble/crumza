import type { IconDoc } from '../types.ts';

export const rotateLeft: IconDoc = {
  slug: 'rotate-left',
  name: 'Rotate left',
  group: 'Actions',
  summary: 'Turns the selection counterclockwise.',
  tags: ['rotate', 'left', 'turns', 'selection', 'counterclockwise'],
  designs: [
    {
      id: 'rotate-left',
      label: 'Rotate left',
      motion: 'The arrow sweeps left as a portrait tile turns to landscape.',
    },
  ],
};
