import type { IconDoc } from '../types.ts';

export const timer: IconDoc = {
  slug: 'timer',
  name: 'Timer',
  group: 'Time',
  summary: 'Starts or checks a countdown.',
  tags: ['timer', 'checks', 'countdown'],
  designs: [
    {
      id: 'timer',
      label: 'Timer',
      motion: 'The crown resets the hand to twelve. The side button stops its clockwise sweep.',
    },
  ],
};
