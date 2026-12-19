import type { IconDoc } from '../types.ts';

export const minus: IconDoc = {
  slug: 'minus',
  name: 'Minus',
  group: 'Actions',
  summary: 'Removes one item or decreases a value.',
  tags: ['minus', 'remove', 'subtract', 'less', 'circle', 'round', 'square', 'box'],
  designs: [
    {
      id: 'minus',
      label: 'Minus',
      motion: 'A one drops beside the minus, bounces once and falls away.',
    },
    {
      id: 'minus-2',
      label: 'Minus in circle',
      motion: 'The minus rocks from right to left as three dots drop away.',
    },
    {
      id: 'minus-3',
      label: 'Minus in square',
      motion: 'The minus opens a list, swipes away the top row and settles back.',
    },
  ],
};
