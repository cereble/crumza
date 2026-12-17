import type { IconDoc } from '../types.ts';

export const clock: IconDoc = {
  slug: 'clock',
  name: 'Clock',
  group: 'Status, files and other',
  summary:
    'The clock icon, in 3 designs. Also found as clock, time, alarm, watch, schedule, wake, ring, bells, hourglass, timer, wait.',
  tags: ['clock', 'time', 'alarm', 'watch', 'schedule', 'wake', 'ring', 'bells', 'hourglass', 'timer', 'wait'],
  designs: [
    { id: 'clock', label: 'Clock', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
    { id: 'clock-2', label: 'Clock 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'clock-3', label: 'Clock 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
