import type { IconDoc } from '../types.ts';

export const play: IconDoc = {
  slug: 'play',
  name: 'Play',
  group: 'Media',
  summary: 'Starts playback.',
  tags: ['play', 'video', 'start', 'media', 'square', 'tile', 'pause', 'toggle'],
  designs: [
    {
      id: 'play',
      label: 'Play',
      motion: 'The top edge of the triangle swings upright to pause, then folds back to play.',
    },
    {
      id: 'play-2',
      label: 'Play square',
      motion: 'The play triangle lifts as a marker glides along the timeline below.',
    },
    {
      id: 'play-3',
      label: 'Play pause',
      motion: 'The pause bars open into rails. Play races through and pulls them closed on the return.',
    },
  ],
};
