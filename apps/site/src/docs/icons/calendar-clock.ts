import type { IconDoc } from '../types.ts';

export const calendarClock: IconDoc = {
  slug: 'calendar-clock',
  name: 'Calendar clock',
  group: 'Time',
  summary: 'Sets an appointment time.',
  tags: ['calendar', 'clock', 'sets', 'appointment', 'time'],
  designs: [
    {
      id: 'calendar-clock',
      label: 'Calendar clock',
      motion: 'The clock winds back half an hour, then catches up in two quick steps as the page rocks.',
    },
  ],
};
