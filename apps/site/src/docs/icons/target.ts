import type { IconDoc } from '../types.ts';

export const target: IconDoc = {
  slug: 'target',
  name: 'Target',
  group: 'Business',
  summary: 'Sets a goal or milestone.',
  tags: ['target', 'goal', 'bullseye', 'aim', 'objective', 'dart', 'hit', 'crosshair', 'focus', 'scope'],
  designs: [
    {
      id: 'target',
      label: 'Target',
      motion: 'The bullseye unfolds into a check as the rings bounce back.',
    },
    {
      id: 'target-2',
      label: 'Bullseye',
      motion: 'The dart pulls free, strikes the centre and quivers on impact.',
    },
    {
      id: 'target-3',
      label: 'Scope',
      motion: 'The sight follows the dot and the crosshairs close around it.',
    },
  ],
};
