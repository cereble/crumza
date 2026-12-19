import type { IconDoc } from '../types.ts';

export const arrowLeft: IconDoc = {
  slug: 'arrow-left',
  name: 'Arrow left',
  group: 'Navigation',
  summary: 'Returns to the previous page.',
  tags: ['arrow', 'left', 'back', 'previous'],
  designs: [
    {
      id: 'arrow-left',
      label: 'Arrow left',
      motion: 'The arrow draws back and darts left. Its wings fold for the flight and flare out to brake.',
    },
    {
      id: 'arrow-left-2',
      label: 'Back in circle',
      motion: 'The tail opens into a second arrowhead as the arrow shoots left.',
    },
    {
      id: 'arrow-left-3',
      label: 'Left from dot',
      motion: 'The dot hops onto the tail, firing the arrow left, then bounces back into place.',
    },
  ],
  notes: [
    'The arrows point the same way on a right-to-left page. Where back is to the right, use <a href="/docs/icons/arrow-right/">Arrow right</a> there.',
  ],
};
