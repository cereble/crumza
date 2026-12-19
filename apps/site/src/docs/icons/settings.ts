import type { IconDoc } from '../types.ts';

export const settings: IconDoc = {
  slug: 'settings',
  name: 'Settings',
  group: 'Navigation',
  summary: 'Opens preferences and configuration.',
  tags: ['settings', 'gear', 'preferences', 'options'],
  designs: [
    {
      id: 'settings',
      label: 'Settings',
      motion: 'The switch tilts and slides as the gear clicks forward and back.',
    },
    {
      id: 'settings-2',
      label: 'Sliders',
      motion: 'The sliders sweep past each other, line up and spring back.',
    },
    {
      id: 'settings-3',
      label: 'Cogwheel',
      motion: 'The larger gear winds up and drives the smaller one in reverse.',
    },
  ],
  notes: [
    'Settings 2 fits a panel of adjustments, such as filters or display options, better than a whole settings page.',
  ],
};
