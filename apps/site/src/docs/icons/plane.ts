import type { IconDoc } from '../types.ts';

export const plane: IconDoc = {
  slug: 'plane',
  name: 'Plane',
  group: 'Travel',
  summary: 'Finds a flight or an airport.',
  tags: [
    'plane',
    'airplane',
    'flight',
    'aircraft',
    'travel',
    'takeoff',
    'departure',
    'runway',
    'front',
    'jet',
    'banking',
  ],
  designs: [
    {
      id: 'plane',
      label: 'Plane',
      motion: 'Two contrails form behind the plane as it banks and levels out.',
    },
    {
      id: 'plane-2',
      label: 'Takeoff',
      motion: 'Runway markings sweep past as the jet lifts its nose and climbs.',
    },
    {
      id: 'plane-3',
      label: 'Landing',
      motion: 'The jet banks, lowers its wheels and settles onto the runway.',
    },
  ],
};
