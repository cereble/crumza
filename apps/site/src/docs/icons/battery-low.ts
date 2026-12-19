import type { IconDoc } from '../types.ts';

export const batteryLow: IconDoc = {
  slug: 'battery-low',
  name: 'Battery low',
  group: 'Devices',
  summary: 'Warns when a device needs charging.',
  tags: ['battery', 'low', 'warns', 'device', 'needs', 'charging'],
  designs: [
    {
      id: 'battery-low',
      label: 'Battery low',
      motion: 'The battery tips upright and the last bar becomes an exclamation mark.',
    },
  ],
};
