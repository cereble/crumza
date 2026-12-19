import type { IconDoc } from '../types.ts';

export const binary: IconDoc = {
  slug: 'binary',
  name: 'Binary',
  group: 'Development',
  summary: 'Displays a value in binary.',
  tags: ['binary', 'bits', 'code', 'digits', 'data', 'badge', 'coin', 'digital', 'file', 'document', 'flip'],
  designs: [
    {
      id: 'binary',
      label: 'Binary',
      motion: 'The bits shift one place, turning 1001 into 0110, then spring back.',
    },
    {
      id: 'binary-2',
      label: 'Binary circle',
      motion: 'The counter rolls through four binary values and clicks back to 01.',
    },
    {
      id: 'binary-3',
      label: 'Binary file',
      motion: 'The one vaults over the zero to swap places, then hops back.',
    },
  ],
};
