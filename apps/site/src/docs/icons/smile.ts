import type { IconDoc } from '../types.ts';

export const smile: IconDoc = {
  slug: 'smile',
  name: 'Smile',
  group: 'Play',
  summary: 'Gives positive sentiment feedback.',
  tags: ['smile', 'happy', 'face', 'emoji', 'joy', 'laugh', 'lol', 'grin', 'cool', 'sunglasses', 'wink'],
  designs: [
    {
      id: 'smile',
      label: 'Smile',
      motion: 'The face tilts into a wink and one corner of the smile curls up.',
    },
    {
      id: 'smile-2',
      label: 'Grin',
      motion: 'The face rocks with laughter as the eyes lift and the grin opens.',
    },
    {
      id: 'smile-3',
      label: 'Sunglasses',
      motion: 'The shades slip down for a quick look both ways, then bounce back.',
    },
  ],
};
