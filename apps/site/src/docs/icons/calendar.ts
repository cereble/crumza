import type { IconDoc } from '../types.ts';

export const calendar: IconDoc = {
  slug: 'calendar',
  name: 'Calendar',
  group: 'Time',
  summary: 'Picks a date or shows a schedule.',
  tags: ['calendar', 'date', 'schedule', 'event', 'check', 'done', 'plus', 'add'],
  designs: [
    {
      id: 'calendar',
      label: 'Calendar',
      motion: 'The last two dates slide forward a day as the calendar rocks on its rings.',
    },
    {
      id: 'calendar-2',
      label: 'Calendar check',
      motion: 'The checkmark unfolds into the number 17, then snaps back into place.',
    },
    {
      id: 'calendar-3',
      label: 'Calendar plus',
      motion: 'The plus sign opens into two calendar entries, then folds back together.',
    },
  ],
};
