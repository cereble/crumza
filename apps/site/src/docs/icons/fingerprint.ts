import type { IconDoc } from '../types.ts';

export const fingerprint: IconDoc = {
  slug: 'fingerprint',
  name: 'Fingerprint',
  group: 'Security',
  summary: 'Verifies identity with a fingerprint.',
  tags: ['fingerprint', 'biometric', 'identity', 'touch', 'verified', 'match', 'scan', 'sensor'],
  designs: [
    {
      id: 'fingerprint',
      label: 'Fingerprint',
      motion: 'The finger rolls across the sensor. The outer ridges fan apart, then spring back into place.',
    },
    {
      id: 'fingerprint-2',
      label: 'Fingerprint check',
      motion: 'The checkmark straightens into a scan line, sweeps up and folds back.',
    },
    {
      id: 'fingerprint-3',
      label: 'Scan fingerprint',
      motion: 'The sensor closes around the finger as two guides sweep down the ridges.',
    },
  ],
};
