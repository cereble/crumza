import type { IconDoc } from '../types.ts';

export const scanFace: IconDoc = {
  slug: 'scan-face',
  name: 'Scan face',
  group: 'Development',
  summary: 'Verifies identity with a face scan.',
  tags: [
    'scan face',
    'face',
    'scan',
    'biometric',
    'recognition',
    'phone',
    'unlock',
    'faceid',
    'reticle',
    'verify',
    'identity',
  ],
  designs: [
    {
      id: 'scan-face',
      label: 'Scan face',
      motion: 'The guides follow a sideways glance, then close in as the face blinks and smiles.',
    },
    {
      id: 'scan-face-2',
      label: 'Face ID',
      motion: 'The phone tilts, blinks and turns its smile into a check.',
    },
    {
      id: 'scan-face-3',
      label: 'Face in circle',
      motion: 'The arcs close in pairs as the face turns and winks.',
    },
  ],
};
