import type { IconDoc } from '../types.ts';

export const lamp: IconDoc = {
  slug: 'lamp',
  name: 'Lamp',
  group: 'Buildings',
  summary: 'Controls a room light.',
  tags: ['lamp', 'controls', 'room', 'light'],
  designs: [
    {
      id: 'lamp',
      label: 'Lamp',
      motion: 'A tug on the chain tips the shade and switches on a pool of light.',
    },
  ],
};
