import type { IconDoc } from '../types.ts';

export const arrowUp: IconDoc = {
  slug: 'arrow-up',
  name: 'Arrow up',
  group: 'Navigation',
  summary: 'Moves to an earlier section.',
  tags: ['top', 'direction', 'scroll', 'rise'],
  designs: [
    {
      id: 'arrow-up',
      label: 'Arrow up',
      motion: 'The arrow dips and springs up. Its wings fold as it rises and flare out to brake.',
    },
    {
      id: 'arrow-up-2',
      label: 'Up in circle',
      motion: 'The arrow rises as its tail unfolds into a second arrowhead.',
    },
    {
      id: 'arrow-up-3',
      label: 'Up from dot',
      motion: 'The dot swings into the tail, sending the arrow up. Both bounce back into place.',
    },
  ],
  notes: ['Arrow up 2, in its ring, stands alone as a round button: back to the top.'],
};
