import type { IconDoc } from '../types.ts';

export const databaseCheck: IconDoc = {
  slug: 'database-check',
  name: 'Database check',
  group: 'Development',
  summary: 'Confirms a successful database operation.',
  tags: ['database', 'check', 'confirms', 'successful', 'operation'],
  designs: [
    {
      id: 'database-check',
      label: 'Database check',
      motion: 'The database drops into place and the checkmark flicks up.',
    },
  ],
};
