import type { IconDoc } from '../types.ts';

export const mail: IconDoc = {
  slug: 'mail',
  name: 'Mail',
  group: 'Communication',
  summary: 'Opens an email or the inbox.',
  tags: ['mail', 'email', 'message', 'envelope', 'inbox', 'open', 'letter', 'read'],
  designs: [
    {
      id: 'mail',
      label: 'Mail',
      motion: 'The flap lifts and a note peeks out. The envelope catches it and the flap settles.',
    },
    {
      id: 'mail-2',
      label: 'Envelope with letter',
      motion: 'The envelope dips and flicks the letter up. A second line appears as the page rocks back.',
    },
  ],
};
