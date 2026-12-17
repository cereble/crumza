import type { IconDoc } from '../types.ts';

export const trash: IconDoc = {
  slug: 'trash',
  name: 'Trash',
  group: 'Actions and editing',
  summary: 'The trash icon, in 3 designs. Also found as trash, delete, remove, bin, basket, paper, can, forever.',
  tags: ['trash', 'delete', 'remove', 'bin', 'basket', 'paper', 'can', 'forever'],
  designs: [
    { id: 'trash', label: 'Trash', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'trash-2', label: 'Trash 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'trash-3', label: 'Trash 3', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
