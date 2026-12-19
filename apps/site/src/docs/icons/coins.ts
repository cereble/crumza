import type { IconDoc } from '../types.ts';

export const coins: IconDoc = {
  slug: 'coins',
  name: 'Coins',
  group: 'Shopping',
  summary: 'Shows a balance or earned credit.',
  tags: ['coins', 'balance', 'earned', 'credit'],
  designs: [
    {
      id: 'coins',
      label: 'Coins',
      motion: 'The front coin rolls left as the top coin slides right. Both settle back in place.',
    },
  ],
};
