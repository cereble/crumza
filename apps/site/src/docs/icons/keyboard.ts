import type { IconDoc } from '../types.ts';

export const keyboard: IconDoc = {
  slug: 'keyboard',
  name: 'Keyboard',
  group: 'Devices',
  summary: 'Opens the on-screen keyboard.',
  tags: ['keyboard', 'screen'],
  designs: [
    {
      id: 'keyboard',
      label: 'Keyboard',
      motion: 'The keystrokes move inward from both sides and finish on the space bar.',
    },
  ],
};
