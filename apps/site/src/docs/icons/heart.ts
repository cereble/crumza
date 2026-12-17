import type { IconDoc } from '../types.ts';

export const heart: IconDoc = {
  slug: 'heart',
  name: 'Heart',
  group: 'Status, files and other',
  summary:
    'The heart icon, in 3 designs. Also found as heart, like, love, favourite, pulse, health, beat, heartbeat, hearts, double.',
  tags: ['heart', 'like', 'love', 'favourite', 'pulse', 'health', 'beat', 'heartbeat', 'hearts', 'double'],
  designs: [
    { id: 'heart', label: 'Heart', motion: 'Its 2 parts turn, stretch and fade, each in its turn.' },
    { id: 'heart-2', label: 'Heart 2', motion: 'Its 3 parts stretch, fade and draw themselves, each in its turn.' },
    { id: 'heart-3', label: 'Heart 3', motion: 'Its 5 parts turn, stretch and fade, each in its turn.' },
  ],
};
