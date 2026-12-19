import type { IconDoc } from '../types.ts';

export const shadow: IconDoc = {
  slug: 'shadow',
  name: 'Shadow',
  group: 'Actions',
  summary: 'Adds an offset shadow to a shape.',
  tags: ['shadow', 'offset', 'shape'],
  designs: [
    {
      id: 'shadow',
      label: 'Shadow',
      motion: 'The tile rocks across the light. Its shadow sweeps to the opposite side and back.',
    },
  ],
};
