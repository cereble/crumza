import type { IconDoc } from '../types.ts';

export const users: IconDoc = {
  slug: 'users',
  name: 'Users',
  group: 'People',
  summary: 'Shows a group or team.',
  tags: ['users', 'people', 'team', 'group', 'members', 'pair', 'friends', 'duo', 'trio'],
  designs: [
    {
      id: 'users',
      label: 'Users',
      motion: 'The two figures trade nods and settle shoulder to shoulder.',
    },
    {
      id: 'users-2',
      label: 'Team',
      motion: 'Two teammates dip, jump into a high five and land a beat apart.',
    },
    {
      id: 'users-3',
      label: 'Trio',
      motion: 'The triangle tips over and swings back. All three faces stay upright.',
    },
  ],
};
