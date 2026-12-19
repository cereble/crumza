import type { IconDoc } from '../types.ts';

export const dice: IconDoc = {
  slug: 'dice',
  name: 'Dice',
  group: 'Play',
  summary: 'Rolls a die or chooses a random result.',
  tags: ['dice', 'die', 'random', 'roll', 'chance'],
  designs: [
    {
      id: 'dice',
      label: 'Dice',
      motion: 'The die hops onto one corner as the pips count down from five to one and back.',
    },
  ],
};
