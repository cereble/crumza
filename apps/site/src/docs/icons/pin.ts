import type { IconDoc } from '../types.ts';

export const pin: IconDoc = {
  slug: 'pin',
  name: 'Pin',
  group: 'Objects',
  summary: 'Pins an item to the top.',
  tags: ['pin', 'pushpin', 'thumbtack', 'pinned', 'stick', 'note', 'sticky', 'memo', 'tack', 'drawing-pin', 'board'],
  designs: [
    {
      id: 'pin',
      label: 'Pin',
      motion: 'The pin pulls free, then the head rocks as the tip lands.',
    },
    {
      id: 'pin-2',
      label: 'Pinned note',
      motion: 'The pin tips sideways and the note swings beneath it.',
    },
    {
      id: 'pin-3',
      label: 'Thumbtack',
      motion: 'The thumbtack lifts free and the surface dips as it lands.',
    },
  ],
};
