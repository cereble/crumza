import type { IconDoc } from '../types.ts';

export const mailCheck: IconDoc = {
  slug: 'mail-check',
  name: 'Mail check',
  group: 'Communication',
  summary: 'Marks an email as handled.',
  tags: ['mail', 'check', 'email', 'handled'],
  designs: [
    {
      id: 'mail-check',
      label: 'Mail check',
      motion: 'The envelope lifts and the checkmark swings up, then taps into place.',
    },
  ],
};
