import type { IconDoc } from '../types.ts';

export const more: IconDoc = {
  slug: 'more',
  name: 'More',
  group: 'Navigation and layout',
  summary: 'Opens more actions. An overflow menu behind three dots: bare, in a circle or in a square.',
  tags: ['more', 'ellipsis', 'options', 'dots', 'overflow'],
  designs: [
    {
      id: 'more',
      label: 'More',
      motion: 'The three dots squash and jump one after another, a wave from left to right.',
    },
    {
      id: 'more-2',
      label: 'More 2',
      motion: 'In a circle: the dots spin two turns and swell one by one while the ring flexes, then an echo spreads.',
    },
    {
      id: 'more-3',
      label: 'More 3',
      motion: 'In a square: the box flexes, then each dot dips and squashes in turn.',
    },
  ],
};
