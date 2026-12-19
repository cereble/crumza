import type { IconDoc } from '../types.ts';

export const plus: IconDoc = {
  slug: 'plus',
  name: 'Plus',
  group: 'Actions',
  summary: 'Adds an item.',
  tags: ['plus', 'add', 'new', 'create', 'circle', 'round', 'square', 'box'],
  designs: [
    {
      id: 'plus',
      label: 'Plus',
      motion: 'The plus slides left to make room for a bouncing one.',
    },
    {
      id: 'plus-2',
      label: 'Add in circle',
      motion: 'Two smaller plus signs bounce in turn and rejoin as one.',
    },
    {
      id: 'plus-3',
      label: 'Add in square',
      motion: 'The plus opens into a list and adds a third row.',
    },
  ],
};
