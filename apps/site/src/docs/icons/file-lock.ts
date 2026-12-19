import type { IconDoc } from '../types.ts';

export const fileLock: IconDoc = {
  slug: 'file-lock',
  name: 'File lock',
  group: 'Security',
  summary: 'Secures a document.',
  tags: ['file', 'lock', 'document', 'protected', 'encrypted', 'secure', 'confidential', 'sealed', 'note'],
  designs: [
    {
      id: 'file-lock',
      label: 'File lock',
      motion: 'The latch slides aside to release the lock. It catches the shackle as the page rocks back.',
    },
    {
      id: 'file-lock-2',
      label: 'Protected document',
      motion: 'The lines turn with the key, then snap back as the lock stamps the page.',
    },
    {
      id: 'file-lock-3',
      label: 'Locked files',
      motion: 'The shackle swings up. As it clicks shut, two lines of text fold into a check.',
    },
  ],
};
