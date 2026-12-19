import type { IconDoc } from '../types.ts';

export const scanEye: IconDoc = {
  slug: 'scan-eye',
  name: 'Scan eye',
  group: 'Security',
  summary: 'Starts an iris scan.',
  tags: ['scan', 'eye', 'iris', 'biometric', 'recognition', 'retina', 'focus', 'target', 'phone', 'device', 'unlock'],
  designs: [
    {
      id: 'scan-eye',
      label: 'Scan eye',
      motion: 'The corners follow the gaze left and right, then lock onto the eye.',
    },
    {
      id: 'scan-eye-2',
      label: 'Iris scan',
      motion: 'The sights tilt to read the iris from both sides, then snap upright.',
    },
    {
      id: 'scan-eye-3',
      label: 'Eye on phone',
      motion: 'The phone turns sideways while the eye stays level and scans the screen.',
    },
  ],
};
