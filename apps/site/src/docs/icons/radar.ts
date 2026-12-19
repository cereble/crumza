import type { IconDoc } from '../types.ts';

export const radar: IconDoc = {
  slug: 'radar',
  name: 'Radar',
  group: 'Places',
  summary: 'Looks for devices or places nearby.',
  tags: ['radar', 'looks', 'devices', 'places', 'nearby'],
  designs: [
    {
      id: 'radar',
      label: 'Radar',
      motion: 'Two blips light up in turn as the beam sweeps clockwise.',
    },
  ],
};
