import type { IconDoc } from '../types.ts';

export const fingerprint: IconDoc = {
  slug: 'fingerprint',
  name: 'Fingerprint',
  group: 'Security and privacy',
  summary:
    'The fingerprint icon, in 3 designs. Also found as fingerprint, biometric, identity, touch, verified, match, scan, sensor.',
  tags: ['fingerprint', 'biometric', 'identity', 'touch', 'verified', 'match', 'scan', 'sensor'],
  designs: [
    {
      id: 'fingerprint',
      label: 'Fingerprint',
      motion: 'Its 6 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'fingerprint-2',
      label: 'Fingerprint 2',
      motion: 'Its 6 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'fingerprint-3',
      label: 'Fingerprint 3',
      motion: 'Its 6 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
