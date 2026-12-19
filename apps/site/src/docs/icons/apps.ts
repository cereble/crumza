import type { IconDoc } from '../types.ts';

export const apps: IconDoc = {
  slug: 'apps',
  name: 'Apps',
  group: 'Actions',
  summary: 'Opens the app switcher.',
  tags: ['apps', 'app', 'switcher'],
  designs: [
    {
      id: 'apps',
      label: 'Apps',
      motion: 'The center tile tilts as the others form a ring and snap back.',
    },
  ],
};
