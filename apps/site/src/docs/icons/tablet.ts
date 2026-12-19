import type { IconDoc } from '../types.ts';

export const tablet: IconDoc = {
  slug: 'tablet',
  name: 'Tablet',
  group: 'Devices',
  summary: 'Previews a layout at tablet size.',
  tags: ['tablet', 'previews', 'layout', 'size'],
  designs: [
    {
      id: 'tablet',
      label: 'Tablet',
      motion: 'The tablet turns to landscape. The home bar swings to the new bottom edge and back.',
    },
  ],
};
