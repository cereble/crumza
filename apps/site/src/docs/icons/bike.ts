import type { IconDoc } from '../types.ts';

export const bike: IconDoc = {
  slug: 'bike',
  name: 'Bike',
  group: 'Travel',
  summary: 'Shows a cycling route or a bike rental.',
  tags: ['bike', 'bicycle', 'cycle', 'cycling', 'ride', 'cyclist', 'rider', 'sprint', 'penny', 'farthing', 'vintage'],
  designs: [
    {
      id: 'bike',
      label: 'Bike',
      motion: 'The front wheel lifts over a bump, then the rear wheel follows and lands.',
    },
    {
      id: 'bike-2',
      label: 'Cyclist',
      motion: 'The cyclist dips forward and pedals twice as both wheels turn.',
    },
    {
      id: 'bike-3',
      label: 'Wheel',
      motion: 'The big wheel spins to a stop, lifting the little wheel off the ground.',
    },
  ],
};
