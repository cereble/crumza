import type { IconDoc } from '../types.ts';

export const calendar: IconDoc = {
  slug: 'calendar',
  name: 'Calendar',
  group: 'Status, files and other',
  summary: 'The calendar icon, in 3 designs. Also found as calendar, date, schedule, event, check, done, plus, add.',
  tags: ['calendar', 'date', 'schedule', 'event', 'check', 'done', 'plus', 'add'],
  designs: [
    { id: 'calendar', label: 'Calendar', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'calendar-2',
      label: 'Calendar 2',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'calendar-3', label: 'Calendar 3', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
