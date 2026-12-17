import type { IconDoc } from '../types.ts';

export const phone: IconDoc = {
  slug: 'phone',
  name: 'Phone',
  group: 'Communication and media',
  summary:
    'The phone icon, in 3 designs. Also found as phone, call, ring, contact, mobile, smartphone, vibrate, circle.',
  tags: ['phone', 'call', 'ring', 'contact', 'mobile', 'smartphone', 'vibrate', 'circle'],
  designs: [
    { id: 'phone', label: 'Phone', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'phone-2', label: 'Phone 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'phone-3', label: 'Phone 3', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
  ],
};
