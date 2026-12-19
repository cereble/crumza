import type { IconDoc } from '../types.ts';

export const arrowRight: IconDoc = {
  slug: 'arrow-right',
  name: 'Arrow right',
  group: 'Navigation',
  summary: 'Continues to the next page.',
  tags: ['arrow', 'right', 'next', 'forward'],
  designs: [
    {
      id: 'arrow-right',
      label: 'Arrow right',
      motion: 'The arrow draws back and darts right. Its wings fold for the flight and flare out to brake.',
    },
    {
      id: 'arrow-right-2',
      label: 'Forward in circle',
      motion: 'The tail opens into a second arrowhead as the arrow shoots right.',
    },
    {
      id: 'arrow-right-3',
      label: 'Right from dot',
      motion: 'The dot hops onto the tail, firing the arrow right, then bounces back into place.',
    },
  ],
  notes: ['Arrow right 2, in its ring, stands alone as a round button: the next slide, or the next step.'],
};
