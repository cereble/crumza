import type { IconDoc } from '../types.ts';

export const skull: IconDoc = {
  slug: 'skull',
  name: 'Skull',
  group: 'Play',
  summary: 'Marks a hazard or a lost life.',
  tags: ['skull', 'hazard', 'lost', 'life'],
  designs: [
    {
      id: 'skull',
      label: 'Skull',
      motion: 'The skull tilts from side to side as its jaw chatters.',
    },
  ],
};
