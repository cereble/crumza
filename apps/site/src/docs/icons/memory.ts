import type { IconDoc } from '../types.ts';

export const memory: IconDoc = {
  slug: 'memory',
  name: 'Memory',
  group: 'Devices',
  summary: 'Shows installed memory and usage.',
  tags: ['memory', 'installed', 'usage'],
  designs: [
    {
      id: 'memory',
      label: 'Memory',
      motion: 'The left edge clicks in first, then the three memory chips pulse in turn.',
    },
  ],
};
