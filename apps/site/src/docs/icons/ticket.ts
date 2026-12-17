import type { IconDoc } from '../types.ts';

export const ticket: IconDoc = {
  slug: 'ticket',
  name: 'Ticket',
  group: 'Transportation and travel',
  summary:
    'The ticket icon, in 3 designs. Also found as ticket, admission, pass, coupon, entry, event, star, voucher, stub, boarding, tear.',
  tags: ['ticket', 'admission', 'pass', 'coupon', 'entry', 'event', 'star', 'voucher', 'stub', 'boarding', 'tear'],
  designs: [
    { id: 'ticket', label: 'Ticket', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'ticket-2', label: 'Ticket 2', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'ticket-3', label: 'Ticket 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
