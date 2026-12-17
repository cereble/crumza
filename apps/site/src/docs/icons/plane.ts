import type { IconDoc } from '../types.ts';

export const plane: IconDoc = {
  slug: 'plane',
  name: 'Plane',
  group: 'Transportation and travel',
  summary:
    'The plane icon, in 3 designs. Also found as plane, airplane, flight, aircraft, travel, takeoff, departure, runway, front, jet, banking.',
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
    { id: 'plane', label: 'Plane', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'plane-2',
      label: 'Plane 2',
      motion: 'Its 3 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'plane-3', label: 'Plane 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
