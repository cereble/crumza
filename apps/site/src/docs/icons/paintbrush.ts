import type { IconDoc } from '../types.ts';

export const paintbrush: IconDoc = {
  slug: 'paintbrush',
  name: 'Paintbrush',
  group: 'Design and creativity',
  summary:
    'The paintbrush icon, in 3 designs. Also found as paintbrush, paint, art, draw, artist, flat brush, stroke, circle, ink.',
  tags: ['paintbrush', 'paint', 'art', 'draw', 'artist', 'flat brush', 'stroke', 'circle', 'ink'],
  designs: [
    { id: 'paintbrush', label: 'Paintbrush', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'paintbrush-2',
      label: 'Paintbrush 2',
      motion: 'Its 3 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'paintbrush-3',
      label: 'Paintbrush 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
