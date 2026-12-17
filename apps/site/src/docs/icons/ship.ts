import type { IconDoc } from '../types.ts';

export const ship: IconDoc = {
  slug: 'ship',
  name: 'Ship',
  group: 'Transportation and travel',
  summary:
    'The ship icon, in 3 designs. Also found as ship, boat, cruise, ferry, sea, sailboat, yacht, sail, bow, vessel, voyage.',
  tags: ['ship', 'boat', 'cruise', 'ferry', 'sea', 'sailboat', 'yacht', 'sail', 'bow', 'vessel', 'voyage'],
  designs: [
    {
      id: 'ship',
      label: 'Ship',
      motion: 'Its 7 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'ship-2', label: 'Ship 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'ship-3', label: 'Ship 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
