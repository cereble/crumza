import type { IconDoc } from '../types.ts';

export const phone: IconDoc = {
  slug: 'phone',
  name: 'Phone',
  group: 'Devices',
  summary: 'Calls a contact.',
  tags: ['phone', 'call', 'ring', 'contact', 'mobile', 'smartphone', 'vibrate', 'circle'],
  designs: [
    {
      id: 'phone',
      label: 'Phone',
      motion: 'The receiver rocks from end to end as two sound waves ripple outward.',
    },
    {
      id: 'phone-2',
      label: 'Mobile',
      motion: 'The phone gives two quick buzzes as the marks on either side tilt with it.',
    },
    {
      id: 'phone-3',
      label: 'Call in circle',
      motion: 'The receiver tips upright to answer two pulses of sound, then swings back.',
    },
  ],
};
