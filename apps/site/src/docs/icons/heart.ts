import type { IconDoc } from '../types.ts';

export const heart: IconDoc = {
  slug: 'heart',
  name: 'Heart',
  group: 'Status',
  summary: 'Saves a favourite.',
  tags: ['heart', 'like', 'love', 'favourite', 'pulse', 'health', 'beat', 'heartbeat', 'hearts', 'double'],
  designs: [
    {
      id: 'heart',
      label: 'Heart',
      motion: 'The heart rocks twice, sending a smaller heart up on each beat.',
    },
    {
      id: 'heart-2',
      label: 'Heart pulse',
      motion: 'A pulse sweeps right twice as each beat sends out ripples.',
    },
    {
      id: 'heart-3',
      label: 'Double heart',
      motion: 'The hearts trade places, tip toward each other and circle home.',
    },
  ],
};
