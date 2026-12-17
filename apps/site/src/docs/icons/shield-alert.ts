import type { IconDoc } from '../types.ts';

export const shieldAlert: IconDoc = {
  slug: 'shield-alert',
  name: 'Shield alert',
  group: 'Security and privacy',
  summary:
    'The shield alert icon, in 3 designs. Also found as shield, alert, warning, danger, risk, threat, breach, broken.',
  tags: ['shield', 'alert', 'warning', 'danger', 'risk', 'threat', 'breach', 'broken'],
  designs: [
    { id: 'shield-alert', label: 'Shield alert', motion: 'Its 6 parts slide, stretch and fade, each in its turn.' },
    {
      id: 'shield-alert-2',
      label: 'Shield alert 2',
      motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'shield-alert-3',
      label: 'Shield alert 3',
      motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.',
    },
  ],
};
