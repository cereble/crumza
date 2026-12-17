import type { IconDoc } from '../types.ts';

export const discount: IconDoc = {
  slug: 'discount',
  name: 'Discount',
  group: 'More',
  summary:
    'The discount icon, in 3 designs. Also found as discount, percent, sale, offer, rate, badge, coin, circle, tag, price, label.',
  tags: ['discount', 'percent', 'sale', 'offer', 'rate', 'badge', 'coin', 'circle', 'tag', 'price', 'label'],
  designs: [
    { id: 'discount', label: 'Discount', motion: 'Its 2 parts turn and stretch, each in its turn.' },
    { id: 'discount-2', label: 'Discount 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'discount-3',
      label: 'Discount 3',
      motion: 'Its 6 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
