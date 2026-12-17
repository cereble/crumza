import type { IconDoc } from '../types.ts';

export const rocket: IconDoc = {
  slug: 'rocket',
  name: 'Rocket',
  group: 'Miscellaneous and engagement',
  summary: 'The rocket icon, in 2 designs. Also found as rocket, launch, start, boost, diagonal, loop.',
  tags: ['rocket', 'launch', 'start', 'boost', 'diagonal', 'loop'],
  designs: [
    { id: 'rocket', label: 'Rocket', motion: 'Its 3 parts slide, stretch and fade, each in its turn.' },
    {
      id: 'rocket-2',
      label: 'Rocket 2',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
