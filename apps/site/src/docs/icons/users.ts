import type { IconDoc } from '../types.ts';

export const users: IconDoc = {
  slug: 'users',
  name: 'Users',
  group: 'User and authentication',
  summary: 'The users icon, in 3 designs. Also found as users, people, team, group, members, pair, friends, duo, trio.',
  tags: ['users', 'people', 'team', 'group', 'members', 'pair', 'friends', 'duo', 'trio'],
  designs: [
    { id: 'users', label: 'Users', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'users-2', label: 'Users 2', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'users-3', label: 'Users 3', motion: 'Its 7 parts slide, turn and stretch, each in its turn.' },
  ],
};
