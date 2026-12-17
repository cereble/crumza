import type { IconDoc } from '../types.ts';

export const arrowRight: IconDoc = {
  slug: 'arrow-right',
  name: 'Arrow right',
  group: 'Navigation and layout',
  summary: 'Goes forward. To the next step, the next page, or a link onwards.',
  tags: ['arrow', 'right', 'next', 'forward'],
  designs: [
    {
      id: 'arrow-right',
      label: 'Arrow right',
      motion: 'The arrow draws back, then shoots off to the right leaving a trail, and slides back in from the left.',
    },
    {
      id: 'arrow-right-2',
      label: 'Arrow right 2',
      motion:
        'An arrow in a ring: the arrow winds back and whirls right round like a compass needle while the ring wobbles, then lands with a ripple and sparks.',
    },
    {
      id: 'arrow-right-3',
      label: 'Arrow right 3',
      motion:
        'An arrow from a dot: the arrow swirls into the dot, which throbs and swells, then bursts and fires the arrow back out to the right.',
    },
  ],
  notes: ['Arrow right 2, in its ring, stands alone as a round button: the next slide, or the next step.'],
};
