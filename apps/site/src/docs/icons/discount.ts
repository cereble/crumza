import type { IconDoc } from '../types.ts';

export const discount: IconDoc = {
  slug: 'discount',
  name: 'Discount',
  group: 'Shopping',
  summary: 'Applies a percentage discount.',
  tags: ['discount', 'percent', 'sale', 'offer', 'rate', 'badge', 'coin', 'circle', 'tag', 'price', 'label'],
  designs: [
    {
      id: 'discount',
      label: 'Discount',
      motion: 'The bar tips level and the dots settle into a division sign before springing back.',
    },
    {
      id: 'discount-2',
      label: 'Discount circle',
      motion: 'The slash splits the coin before its halves click back together.',
    },
    {
      id: 'discount-3',
      label: 'Sale tag',
      motion: 'Two price tags fan apart at the eyelet. The marked tag swings back over the other.',
    },
  ],
};
