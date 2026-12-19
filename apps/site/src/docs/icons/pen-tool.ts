import type { IconDoc } from '../types.ts';

export const penTool: IconDoc = {
  slug: 'pen-tool',
  name: 'Pen tool',
  group: 'Design',
  summary: 'Places anchor points to draw a vector path.',
  tags: ['pen-tool', 'pen', 'vector', 'bezier', 'path', 'draw', 'nib'],
  designs: [
    {
      id: 'pen-tool',
      label: 'Pen tool',
      motion: 'The nib stretches a line from an anchor, then reels it back.',
    },
    {
      id: 'pen-tool-3',
      label: 'Bézier handle',
      motion: 'The nib bends the path towards its anchor. A round handle marks the tangent as the curve tightens.',
    },
  ],
};
