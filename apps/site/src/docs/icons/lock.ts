import type { IconDoc } from '../types.ts';

export const lock: IconDoc = {
  slug: 'lock',
  name: 'Lock',
  group: 'Security',
  summary: 'Restricts access.',
  tags: ['lock', 'secure', 'password', 'private'],
  designs: [
    {
      id: 'lock',
      label: 'Lock',
      motion: 'The slot turns, the shackle lifts and the lock clicks shut.',
    },
  ],
};
