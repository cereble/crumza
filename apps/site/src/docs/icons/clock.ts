import type { IconDoc } from '../types.ts';

export const clock: IconDoc = {
  slug: 'clock',
  name: 'Clock',
  group: 'Time',
  summary: 'Shows the time.',
  tags: ['clock', 'time', 'alarm', 'watch', 'schedule', 'wake', 'ring', 'bells', 'hourglass', 'timer', 'wait'],
  designs: [
    {
      id: 'clock',
      label: 'Clock',
      motion: 'The hands rewind half an hour and return in three ticks.',
    },
    {
      id: 'clock-2',
      label: 'Alarm',
      motion: 'At seven the hammer strikes each bell three times.',
    },
    {
      id: 'clock-3',
      label: 'Hourglass',
      motion: 'The hourglass turns over and three grains fall through the neck.',
    },
  ],
};
