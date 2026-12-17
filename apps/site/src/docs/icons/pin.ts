import type { IconDoc } from '../types.ts';

export const pin: IconDoc = {
  slug: 'pin',
  name: 'Pin',
  group: 'Miscellaneous and engagement',
  summary:
    'The pin icon, in 3 designs. Also found as pin, pushpin, thumbtack, pinned, stick, note, sticky, memo, tack, drawing-pin, board.',
  tags: ['pin', 'pushpin', 'thumbtack', 'pinned', 'stick', 'note', 'sticky', 'memo', 'tack', 'drawing-pin', 'board'],
  designs: [
    { id: 'pin', label: 'Pin', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'pin-2',
      label: 'Pin 2',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'pin-3', label: 'Pin 3', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
