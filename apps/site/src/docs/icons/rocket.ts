import type { IconDoc } from '../types.ts';

export const rocket: IconDoc = {
  slug: 'rocket',
  name: 'Rocket',
  group: 'Objects',
  summary: 'Launches a project.',
  tags: ['rocket', 'launch', 'start', 'boost', 'diagonal', 'liftoff', 'launch pad'],
  designs: [
    {
      id: 'rocket',
      label: 'Rocket',
      motion: 'The rocket tips upright and fires its engine. Two streaks rush past as it climbs.',
    },
    {
      id: 'rocket-2',
      label: 'Launch',
      motion: 'The launch pad recedes as the engine pulses, then widens to catch the returning rocket.',
    },
  ],
};
