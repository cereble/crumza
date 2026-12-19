import type { IconDoc } from '../types.ts';

export const lockKeyhole: IconDoc = {
  slug: 'lock-keyhole',
  name: 'Lock keyhole',
  group: 'Security',
  summary: 'Protects private content with a lock.',
  tags: ['lock', 'keyhole', 'padlock', 'secure', 'private', 'round', 'hanging', 'door', 'plate', 'access'],
  designs: [
    {
      id: 'lock-keyhole',
      label: 'Lock keyhole',
      motion: 'The shackle seats as the keyhole makes a quarter turn.',
    },
    {
      id: 'lock-keyhole-2',
      label: 'Padlock',
      motion: 'The keyhole tips, then the padlock swings from its shackle.',
    },
    {
      id: 'lock-keyhole-3',
      label: 'Keyhole circle',
      motion: 'The keyhole turns through two stops and springs back upright.',
    },
  ],
};
