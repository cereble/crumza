import type { IconDoc } from '../types.ts';

export const link: IconDoc = {
  slug: 'link',
  name: 'Link',
  group: 'More',
  summary:
    'The link icon, in 3 designs. Also found as link, url, chain, connect, rings, interlock, join, clamp, hyperlink.',
  tags: ['link', 'url', 'chain', 'connect', 'rings', 'interlock', 'join', 'clamp', 'hyperlink'],
  designs: [
    { id: 'link', label: 'Link', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'link-2', label: 'Link 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'link-3',
      label: 'Link 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
