import type { IconDoc } from '../types.ts';

export const globe: IconDoc = {
  slug: 'globe',
  name: 'Globe',
  group: 'Places',
  summary: 'Selects a region or language.',
  tags: ['globe', 'world', 'language', 'internet', 'web', 'desk', 'stand', 'geography', 'planet', 'orbit', 'space'],
  designs: [
    {
      id: 'globe',
      label: 'Globe',
      motion: 'The globe tilts to follow a satellite across the equator.',
    },
    {
      id: 'globe-2',
      label: 'Desk globe',
      motion: 'The globe swings in its cradle and rocks the stand onto one edge.',
    },
    {
      id: 'globe-3',
      label: 'Orbiting planet',
      motion: 'A moon circles the planet as the ring tips twice.',
    },
  ],
};
