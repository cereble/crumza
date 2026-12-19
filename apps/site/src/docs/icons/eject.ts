import type { IconDoc } from '../types.ts';

export const eject: IconDoc = {
  slug: 'eject',
  name: 'Eject',
  group: 'Media',
  summary: 'Releases a mounted drive or disc.',
  tags: ['eject', 'releases', 'mounted', 'drive', 'disc'],
  designs: [
    {
      id: 'eject',
      label: 'Eject',
      motion: 'The tray dips and sends the triangle up, then catches it with a short bounce.',
    },
  ],
};
