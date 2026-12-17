import type { IconDoc } from '../types.ts';

export const maximize: IconDoc = {
  slug: 'maximize',
  name: 'Maximize',
  group: 'Interface and layout',
  summary:
    'The maximize icon, in 3 designs. Also found as maximize, fullscreen, full screen, enlarge, zoom, monitor, screen, display, arrows.',
  tags: ['maximize', 'fullscreen', 'full screen', 'enlarge', 'zoom', 'monitor', 'screen', 'display', 'arrows'],
  designs: [
    { id: 'maximize', label: 'Maximize', motion: 'Its 6 parts slide, stretch and fade, each in its turn.' },
    { id: 'maximize-2', label: 'Maximize 2', motion: 'Its 5 parts slide, stretch and fade, each in its turn.' },
    { id: 'maximize-3', label: 'Maximize 3', motion: 'Its 3 parts slide, stretch and fade, each in its turn.' },
  ],
};
