import type { IconDoc } from '../types.ts';

export const gift: IconDoc = {
  slug: 'gift',
  name: 'Gift',
  group: 'Shopping',
  summary: 'Opens a gift or reward.',
  tags: ['gift', 'present', 'reward', 'surprise', 'rattle', 'bow', 'card', 'voucher', 'coupon'],
  designs: [
    {
      id: 'gift',
      label: 'Gift',
      motion: 'The lid tips sideways as a heart pops out and drops back inside.',
    },
    {
      id: 'gift-2',
      label: 'Gift bow',
      motion: 'The bow flaps like a pair of wings and lifts the gift off the ground.',
    },
    {
      id: 'gift-3',
      label: 'Gift card',
      motion: 'The bow folds aside as a discount voucher slides out of the sleeve.',
    },
  ],
};
