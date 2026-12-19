import type { IconDoc } from '../types.ts';

export const stop: IconDoc = {
  slug: 'stop',
  name: 'Stop',
  group: 'Media',
  summary: 'Ends playback or recording.',
  tags: ['stop', 'ends', 'playback', 'recording'],
  designs: [
    {
      id: 'stop',
      label: 'Stop',
      motion: 'Three bars form a wave that flattens as the button lands.',
    },
  ],
};
