import type { IconDoc } from '../types.ts';

export const folder: IconDoc = {
  slug: 'folder',
  name: 'Folder',
  group: 'Files',
  summary: 'Groups related files.',
  tags: ['folder', 'files', 'directory', 'documents', 'open', 'browse'],
  designs: [
    {
      id: 'folder',
      label: 'Folder',
      motion: 'The pocket opens and two files fan out before sliding back inside.',
    },
    {
      id: 'folder-2',
      label: 'Open files',
      motion: 'The cover tips open as one file rises for a closer look.',
    },
  ],
};
