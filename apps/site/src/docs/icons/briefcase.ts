import type { IconDoc } from '../types.ts';

export const briefcase: IconDoc = {
  slug: 'briefcase',
  name: 'Briefcase',
  group: 'Business',
  summary: 'Opens a work profile.',
  tags: ['briefcase', 'work', 'business', 'job', 'case', 'open', 'documents', 'satchel', 'bag'],
  designs: [
    {
      id: 'briefcase',
      label: 'Briefcase',
      motion: 'The clasp turns as the case lifts and clicks shut when it lands.',
    },
    {
      id: 'briefcase-2',
      label: 'Portfolio',
      motion: 'The lid springs open and a document slips into view.',
    },
    {
      id: 'briefcase-3',
      label: 'Satchel',
      motion: 'The tabs swing out and two papers fan above the satchel.',
    },
  ],
};
