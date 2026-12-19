import type { IconDoc } from '../types.ts';

export const satellite: IconDoc = {
  slug: 'satellite',
  name: 'Satellite',
  group: 'Devices',
  summary: 'Displays a satellite connection.',
  tags: ['satellite', 'displays', 'connection'],
  designs: [
    {
      id: 'satellite',
      label: 'Satellite',
      motion: 'The satellite tracks a signal, steadies and sends a pulse outward.',
    },
  ],
};
