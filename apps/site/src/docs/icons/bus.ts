import type { IconDoc } from '../types.ts';

export const bus: IconDoc = {
  slug: 'bus',
  name: 'Bus',
  group: 'Travel',
  summary: 'Finds a bus or shuttle route.',
  tags: ['bus', 'coach', 'transit', 'shuttle', 'transport', 'double', 'decker', 'tour', 'front', 'city', 'route'],
  designs: [
    {
      id: 'bus',
      label: 'Bus',
      motion: 'The bus pitches up over a speed bump and rocks on its suspension as it lands.',
    },
    {
      id: 'bus-2',
      label: 'Double decker',
      motion: 'The bus dips at a stop, opens both doors, then pulls away.',
    },
    {
      id: 'bus-3',
      label: 'Bus front',
      motion: 'The bus rocks gently as the wiper sweeps across the windshield.',
    },
  ],
};
