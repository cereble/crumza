import type { IconDoc } from '../types.ts';

export const move: IconDoc = {
  slug: 'move',
  name: 'Move',
  group: 'Navigation',
  summary: 'Drags an object in any direction.',
  tags: ['move', 'drags', 'object', 'any', 'direction'],
  designs: [
    {
      id: 'move',
      label: 'Move',
      motion: 'The arrows drag right, up, left and down before springing back.',
    },
  ],
};
