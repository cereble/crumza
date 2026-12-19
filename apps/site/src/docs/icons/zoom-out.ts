import type { IconDoc } from '../types.ts';

export const zoomOut: IconDoc = {
  slug: 'zoom-out',
  name: 'Zoom out',
  group: 'Actions',
  summary: 'Reduces the magnification of the current view.',
  tags: ['zoom', 'out', 'reduces', 'magnification', 'current', 'view'],
  designs: [
    {
      id: 'zoom-out',
      label: 'Zoom out',
      motion: 'The minus sign contracts as the lens sweeps down and left.',
    },
  ],
};
