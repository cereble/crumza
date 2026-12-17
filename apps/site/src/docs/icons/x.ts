import type { IconDoc } from '../types.ts';

export const x: IconDoc = {
  slug: 'x',
  name: 'X',
  group: 'Actions and editing',
  summary:
    'The x icon, in 3 designs. Also found as x, close, cancel, dismiss, delete, circle, round, backspace, erase.',
  tags: ['x', 'close', 'cancel', 'dismiss', 'delete', 'circle', 'round', 'backspace', 'erase'],
  designs: [
    { id: 'x', label: 'X', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
    { id: 'x-2', label: 'X 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'x-3', label: 'X 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
