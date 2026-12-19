import type { IconDoc } from '../types.ts';

export const userRound: IconDoc = {
  slug: 'user-round',
  name: 'User round',
  group: 'People',
  summary: 'Identifies the current account.',
  tags: ['user', 'profile', 'account', 'avatar', 'person', 'square', 'portrait', 'verified', 'check', 'approved'],
  designs: [
    {
      id: 'user-round',
      label: 'User round',
      motion: 'The person glances left, turns right and blinks before facing forward.',
    },
    {
      id: 'user-round-2',
      label: 'Profile card',
      motion: 'The portrait moves left as two lines of contact details appear.',
    },
    {
      id: 'user-round-3',
      label: 'Verified profile',
      motion: 'The check taps the shoulder and springs up as the person nods.',
    },
  ],
};
