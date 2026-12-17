import type { IconDoc } from '../types.ts';

export const userRound: IconDoc = {
  slug: 'user-round',
  name: 'User round',
  group: 'User and authentication',
  summary:
    'The user round icon, in 3 designs. Also found as user, profile, account, avatar, person, square, portrait, verified, check, approved.',
  tags: ['user', 'profile', 'account', 'avatar', 'person', 'square', 'portrait', 'verified', 'check', 'approved'],
  designs: [
    { id: 'user-round', label: 'User round', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'user-round-2',
      label: 'User round 2',
      motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'user-round-3',
      label: 'User round 3',
      motion: 'Its 5 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
