import type { IconDoc } from '../types.ts';

export const arrowUp: IconDoc = {
  slug: 'arrow-up',
  name: 'Arrow up',
  group: 'Navigation and layout',
  summary: 'Goes up. Back to the top of a page, up a level, or a value that rises.',
  tags: ['top', 'direction', 'scroll', 'rise'],
  designs: [
    {
      id: 'arrow-up',
      label: 'Arrow up',
      motion: 'The arrow crouches and launches out of the top in a puff of smoke, then rises back in from below.',
    },
    {
      id: 'arrow-up-2',
      label: 'Arrow up 2',
      motion:
        'An arrow in a ring: the arrow winds back and whirls right round like a compass needle while the ring wobbles, then lands with a ripple and sparks.',
    },
    {
      id: 'arrow-up-3',
      label: 'Arrow up 3',
      motion:
        'An arrow from a dot: the arrow swirls into the dot, which throbs and swells, then bursts and fires the arrow back out upwards.',
    },
  ],
  notes: ['Arrow up 2, in its ring, stands alone as a round button: back to the top.'],
};
