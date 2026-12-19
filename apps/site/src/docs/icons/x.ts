import type { IconDoc } from '../types.ts';

export const x: IconDoc = {
  slug: 'x',
  name: 'X',
  group: 'Actions',
  summary: 'Closes a panel or cancels an action.',
  tags: ['x', 'close', 'cancel', 'dismiss', 'delete', 'circle', 'round', 'backspace', 'erase'],
  designs: [
    {
      id: 'x',
      label: 'X',
      motion: 'The X slips into a window corner, closes the window and springs back.',
    },
    {
      id: 'x-2',
      label: 'Close circle',
      motion: 'The cross pinches, then flicks open as the circle rebounds.',
    },
    {
      id: 'x-3',
      label: 'Backspace',
      motion: 'The X becomes a cursor that steps back to erase three dots.',
    },
  ],
};
