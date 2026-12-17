import type { IconDoc } from '../types.ts';

export const user: IconDoc = {
  slug: 'user',
  name: 'User',
  group: 'User and authentication',
  summary:
    'The user icon, in 3 designs. Also found as user, profile, account, person, circle, avatar, add, plus, invite.',
  tags: ['user', 'profile', 'account', 'person', 'circle', 'avatar', 'add', 'plus', 'invite'],
  designs: [
    { id: 'user', label: 'User', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'user-2', label: 'User 2', motion: 'Its 4 parts slide, stretch and fade, each in its turn.' },
    { id: 'user-3', label: 'User 3', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
