import type { IconDoc } from '../types.ts';

export const shieldAlert: IconDoc = {
  slug: 'shield-alert',
  name: 'Shield alert',
  group: 'Security',
  summary: 'Reports a risk to your account.',
  tags: ['shield', 'alert', 'warning', 'danger', 'risk', 'threat', 'breach', 'broken'],
  designs: [
    {
      id: 'shield-alert',
      label: 'Shield alert',
      motion: 'The exclamation mark sweeps across a dial, then springs upright.',
    },
    {
      id: 'shield-alert-2',
      label: 'Shield warning',
      motion: 'The warning badge snaps into the shield and bounces back to the rim.',
    },
    {
      id: 'shield-alert-3',
      label: 'Broken shield',
      motion: 'The broken corner snaps into place, then swings loose again.',
    },
  ],
};
