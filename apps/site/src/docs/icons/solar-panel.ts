import type { IconDoc } from '../types.ts';

export const solarPanel: IconDoc = {
  slug: 'solar-panel',
  name: 'Solar panel',
  group: 'Devices',
  summary: 'Shows energy produced by the sun.',
  tags: ['solar', 'panel', 'energy', 'produced', 'sun'],
  designs: [
    {
      id: 'solar-panel',
      label: 'Solar panel',
      motion: 'The panel pivots on its stand to follow the sun across the sky.',
    },
  ],
};
