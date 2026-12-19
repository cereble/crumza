import type { IconDoc } from '../types.ts';

export const resize: IconDoc = {
  slug: 'resize',
  name: 'Resize',
  group: 'Design',
  summary: 'Resizes an object from opposite corners.',
  tags: ['resize', 'resizes', 'object', 'opposite', 'corners'],
  designs: [
    {
      id: 'resize',
      label: 'Resize',
      motion: 'The handles slide together, then pull the diagonal taut again.',
    },
  ],
};
