import type { IconDoc } from '../types.ts';

export const loader: IconDoc = {
  slug: 'loader',
  name: 'Loader',
  group: 'Status, files and other',
  summary: 'The loader icon, in 2 designs. Also found as loading, spinner, progress, wait, busy, arcs.',
  tags: ['loading', 'spinner', 'progress', 'wait', 'busy', 'arcs'],
  designs: [
    { id: 'loader', label: 'Loader', motion: 'Its 2 parts turn, stretch and fade, each in its turn.' },
    { id: 'loader-3', label: 'Loader 3', motion: 'Its 3 parts turn, stretch and draw themselves, each in its turn.' },
  ],
};
