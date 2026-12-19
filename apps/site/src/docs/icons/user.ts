import type { IconDoc } from '../types.ts';

export const user: IconDoc = {
  slug: 'user',
  name: 'User',
  group: 'People',
  summary: 'Shows a personal profile.',
  tags: ['user', 'profile', 'account', 'person', 'circle', 'avatar', 'add', 'plus', 'invite'],
  designs: [
    {
      id: 'user',
      label: 'User',
      motion: 'The person leans to one side and waves twice.',
    },
    {
      id: 'user-2',
      label: 'Profile circle',
      motion: 'The portrait turns into a smile, gives a wink and settles back.',
    },
    {
      id: 'user-3',
      label: 'User plus',
      motion: 'The plus folds into a check as the person nods.',
    },
  ],
};
