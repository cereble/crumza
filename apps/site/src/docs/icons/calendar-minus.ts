import type { IconDoc } from '../types.ts';

export const calendarMinus: IconDoc = {
  slug: 'calendar-minus',
  name: 'Calendar minus',
  group: 'Time',
  summary: 'Removes a date from the selection.',
  tags: ['calendar', 'minus', 'removes', 'date', 'selection'],
  designs: [
    {
      id: 'calendar-minus',
      label: 'Calendar minus',
      motion: 'The minus lifts the middle date from a row of three. The other two slide together.',
    },
  ],
};
