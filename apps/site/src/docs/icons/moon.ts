import type { IconDoc } from '../types.ts';

export const moon: IconDoc = {
  slug: 'moon',
  name: 'Moon',
  group: 'Weather',
  summary: 'Switches to the dark theme or enables a sleep mode.',
  tags: ['dark', 'night', 'theme', 'sleep', 'star', 'crescent', 'snooze', 'bedtime'],
  designs: [
    {
      id: 'moon',
      label: 'Moon',
      motion: 'The crescent rocks beneath a star. Two glints flash above its tips.',
    },
    {
      id: 'moon-2',
      label: 'Moon and star',
      motion: 'A star circles the crescent, leaving a curved trail.',
    },
    {
      id: 'moon-3',
      label: 'Sleep',
      motion: 'Two Zs drift up one after the other as the crescent rocks.',
    },
  ],
};
