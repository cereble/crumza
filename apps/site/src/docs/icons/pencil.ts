import type { IconDoc } from '../types.ts';

export const pencil: IconDoc = {
  slug: 'pencil',
  name: 'Pencil',
  group: 'Design',
  summary: 'Edits a name or starts a sketch.',
  tags: ['pencil', 'write', 'draw', 'sketch', 'sharpen', 'sharp', 'cup', 'holder', 'stationery'],
  designs: [
    {
      id: 'pencil',
      label: 'Pencil',
      motion: 'The pencil draws two short hatch marks and lifts between strokes.',
    },
    {
      id: 'pencil-2',
      label: 'Sharpened pencil',
      motion: 'The point taps out three dots and lifts off the page.',
    },
    {
      id: 'pencil-3',
      label: 'Pencil cup',
      motion: 'The pencils sway in turn as the cup rocks from side to side.',
    },
  ],
};
