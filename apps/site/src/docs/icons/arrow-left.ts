import type { IconDoc } from '../types.ts';

export const arrowLeft: IconDoc = {
  slug: 'arrow-left',
  name: 'Arrow left',
  group: 'Navigation and layout',
  summary: 'Goes back. To the previous page, step or item.',
  tags: ['arrow', 'left', 'back', 'previous'],
  designs: [
    {
      id: 'arrow-left',
      label: 'Arrow left',
      motion: 'The arrow draws back, then shoots off to the left leaving a trail, and slides back in from the right.',
    },
    {
      id: 'arrow-left-2',
      label: 'Arrow left 2',
      motion:
        'An arrow in a ring: the arrow winds back and whirls right round like a compass needle while the ring wobbles, then lands with a ripple and sparks.',
    },
    {
      id: 'arrow-left-3',
      label: 'Arrow left 3',
      motion:
        'An arrow from a dot: the arrow swirls into the dot, which throbs and swells, then bursts and fires the arrow back out to the left.',
    },
  ],
  notes: [
    'The arrows point the same way on a right-to-left page. Where back is to the right, use <a href="/docs/icons/arrow-right/">Arrow right</a> there.',
  ],
};
