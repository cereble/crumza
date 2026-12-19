import type { IconDoc } from '../types.ts';

export const folderCheck: IconDoc = {
  slug: 'folder-check',
  name: 'Folder check',
  group: 'Files',
  summary: 'Marks a folder as complete.',
  tags: ['folder', 'check', 'complete'],
  designs: [
    {
      id: 'folder-check',
      label: 'Folder check',
      motion: 'The first tick springs up. A second swings in and the folder catches them both.',
    },
  ],
};
