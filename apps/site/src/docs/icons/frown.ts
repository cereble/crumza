import type { IconDoc } from '../types.ts';

export const frown: IconDoc = {
  slug: 'frown',
  name: 'Frown',
  group: 'Play',
  summary: 'Gives negative sentiment feedback.',
  tags: ['frown', 'sad', 'unhappy', 'face', 'emoji', 'cry', 'tear', 'crying', 'gloomy', 'sigh', 'disappointed'],
  designs: [
    {
      id: 'frown',
      label: 'Frown',
      motion: 'The eyes droop and the frown deepens as the head shakes from side to side.',
    },
    {
      id: 'frown-2',
      label: 'Crying',
      motion: 'The eyes squeeze shut and the lip trembles as a tear rolls down one cheek.',
    },
    {
      id: 'frown-3',
      label: 'Worried',
      motion: 'The eyes dart left and right, then close as the head dips.',
    },
  ],
};
