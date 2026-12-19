import type { IconDoc } from '../types.ts';

export const ticket: IconDoc = {
  slug: 'ticket',
  name: 'Ticket',
  group: 'Travel',
  summary: 'Shows a booking, pass or ticket for an event.',
  tags: ['ticket', 'admission', 'pass', 'coupon', 'entry', 'event', 'star', 'voucher', 'stub', 'boarding', 'tear'],
  designs: [
    {
      id: 'ticket',
      label: 'Ticket',
      motion: 'A punch cuts a hole in the ticket and a paper disc drops out.',
    },
    {
      id: 'ticket-2',
      label: 'Admission',
      motion: 'The ticket tosses its star into the air and catches it.',
    },
    {
      id: 'ticket-3',
      label: 'Ticket stub',
      motion: 'The stub tears off and two lines join into a checkmark.',
    },
  ],
};
