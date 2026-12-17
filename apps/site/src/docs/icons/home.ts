import type { IconDoc } from '../types.ts';

export const home: IconDoc = {
  slug: 'home',
  name: 'Home',
  group: 'Navigation and layout',
  summary: 'Goes back to the start. The main screen of an app, or the front page of a site.',
  tags: ['home', 'house', 'main', 'start'],
  designs: [
    {
      id: 'home',
      label: 'Home',
      motion: 'The house crouches, hops and tilts, lands with a puff of dust either side, and its door blinks shut.',
    },
    {
      id: 'home-2',
      label: 'Home 2',
      motion: 'A cottage squashes down, its roof spins a full turn, a puff rises from it and the window swells.',
    },
    {
      id: 'home-3',
      label: 'Home 3',
      motion: 'The house jumps and turns in the air, a gust behind it, and its round window winks as it lands.',
    },
  ],
};
