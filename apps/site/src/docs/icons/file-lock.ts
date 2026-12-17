import type { IconDoc } from '../types.ts';

export const fileLock: IconDoc = {
  slug: 'file-lock',
  name: 'File lock',
  group: 'Security and privacy',
  summary:
    'The file lock icon, in 3 designs. Also found as file, lock, document, protected, encrypted, secure, confidential, sealed, note.',
  tags: ['file', 'lock', 'document', 'protected', 'encrypted', 'secure', 'confidential', 'sealed', 'note'],
  designs: [
    { id: 'file-lock', label: 'File lock', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'file-lock-2',
      label: 'File lock 2',
      motion: 'Its 6 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'file-lock-3',
      label: 'File lock 3',
      motion: 'Its 6 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
