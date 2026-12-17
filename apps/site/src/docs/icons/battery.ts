import type { IconDoc } from '../types.ts';

export const battery: IconDoc = {
  slug: 'battery',
  name: 'Battery',
  group: 'More',
  summary:
    'The battery icon, in 3 designs. Also found as battery, charge, power, energy, vertical, level, charging, plugged.',
  tags: ['battery', 'charge', 'power', 'energy', 'vertical', 'level', 'charging', 'plugged'],
  designs: [
    { id: 'battery', label: 'Battery', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'battery-2', label: 'Battery 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'battery-3', label: 'Battery 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
