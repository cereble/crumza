import type { IconDoc } from '../types.ts';

export const key: IconDoc = {
  slug: 'key',
  name: 'Key',
  group: 'Security',
  summary: 'Unlocks access with a saved key.',
  tags: ['key', 'password', 'unlock', 'access', 'keychain', 'keyring'],
  designs: [
    {
      id: 'key',
      label: 'Key',
      motion: 'The key slides in, pivots on its tip and springs back.',
    },
    {
      id: 'key-2',
      label: 'Key ring',
      motion: 'The key swings in first, followed by the tag, then both sway back into place.',
    },
  ],
};
