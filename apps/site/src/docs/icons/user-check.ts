import type { IconDoc } from '../types.ts';

export const userCheck: IconDoc = {
  slug: 'user-check',
  name: 'User check',
  group: 'People',
  summary: 'Confirms a profile or membership.',
  tags: ['user', 'check', 'verified', 'approved', 'account', 'badge', 'trusted', 'id', 'card', 'identity'],
  designs: [
    {
      id: 'user-check',
      label: 'User check',
      motion: 'The checkmark flicks up and the profile nods in reply.',
    },
    {
      id: 'user-check-2',
      label: 'Approved user',
      motion: 'The badge lifts, tips and settles beside the shoulder.',
    },
    {
      id: 'user-check-3',
      label: 'Verified ID',
      motion: 'The card tilts and the checkmark presses into place.',
    },
  ],
};
