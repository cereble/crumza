import type { IconDoc } from '../types.ts';

export const settings: IconDoc = {
  slug: 'settings',
  name: 'Settings',
  group: 'Navigation and layout',
  summary: 'Opens preferences. A gear, a set of sliders or a cog with teeth.',
  tags: ['settings', 'gear', 'preferences', 'options'],
  designs: [
    {
      id: 'settings',
      label: 'Settings',
      motion: 'The gear winds back, then spins more than a full turn as its hub tightens, with sparks as it stops.',
    },
    {
      id: 'settings-2',
      label: 'Settings 2',
      motion: 'Three sliders: each knob slides along its rail and turns, one after another, and the rails flex.',
    },
    {
      id: 'settings-3',
      label: 'Settings 3',
      motion: 'The teeth and the wheel turn against each other, then the hub pulses and a ring of shock spreads out.',
    },
  ],
  notes: [
    'Settings 2 fits a panel of adjustments, such as filters or display options, better than a whole settings page.',
  ],
};
