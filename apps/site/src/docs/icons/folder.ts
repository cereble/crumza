import type { IconDoc } from '../types.ts';

export const folder: IconDoc = {
  slug: 'folder',
  name: 'Folder',
  group: 'Status, files and other',
  summary: 'The folder icon, in 2 designs. Also found as folder, files, directory, documents, open, browse.',
  tags: ['folder', 'files', 'directory', 'documents', 'open', 'browse'],
  designs: [
    { id: 'folder', label: 'Folder', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'folder-2', label: 'Folder 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
