import type { IconDoc } from '../types.ts';

export const scan: IconDoc = {
  slug: 'scan',
  name: 'Scan',
  group: 'Actions',
  summary: 'Frames a code or document for scanning.',
  tags: ['scan', 'frames', 'code', 'document', 'scanning'],
  designs: [
    {
      id: 'scan',
      label: 'Scan',
      motion: 'The scan line sweeps down, then folds into a checkmark.',
    },
  ],
};
