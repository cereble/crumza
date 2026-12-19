import type { IconDoc } from '../types.ts';

export const maximize: IconDoc = {
  slug: 'maximize',
  name: 'Maximize',
  group: 'Layout',
  summary: 'Expands a view to full screen.',
  tags: ['maximize', 'fullscreen', 'full screen', 'enlarge', 'zoom', 'monitor', 'screen', 'display', 'arrows'],
  designs: [
    {
      id: 'maximize',
      label: 'Maximize',
      motion: 'The corners join and the window stretches sideways, then opens vertically.',
    },
    {
      id: 'maximize-2',
      label: 'Full screen',
      motion: 'The stand folds away as two arrows stretch the screen open.',
    },
    {
      id: 'maximize-3',
      label: 'Zoom outwards',
      motion: 'The arrows pull apart to reveal a larger tile.',
    },
  ],
};
