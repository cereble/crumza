import type { IconDoc } from '../types.ts';

export const sandwich: IconDoc = {
  slug: 'sandwich',
  name: 'Sandwich',
  group: 'Food',
  summary: 'Finds a sandwich or a quick lunch.',
  tags: ['sandwich', 'lunch', 'snack', 'bread', 'food', 'triangle', 'wedge', 'half', 'sub', 'baguette', 'roll'],
  designs: [
    {
      id: 'sandwich',
      label: 'Sandwich',
      motion: 'A bite leaves a scalloped edge and sends two crumbs flying.',
    },
    {
      id: 'sandwich-2',
      label: 'Layered sandwich',
      motion: 'The top slice tips up to let the cheese slide in.',
    },
    {
      id: 'sandwich-3',
      label: 'Sub',
      motion: 'The sub tips forward as two curls of steam rise from the crust.',
    },
  ],
};
