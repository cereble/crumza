import type { IconDoc } from '../types.ts';

export const minimize: IconDoc = {
  slug: 'minimize',
  name: 'Minimize',
  group: 'Interface and layout',
  summary:
    'The minimize icon, in 3 designs. Also found as minimize, shrink, exit fullscreen, reduce, collapse, window, taskbar, dock, pip, mini player, picture in picture.',
  tags: [
    'minimize',
    'shrink',
    'exit fullscreen',
    'reduce',
    'collapse',
    'window',
    'taskbar',
    'dock',
    'pip',
    'mini player',
    'picture in picture',
  ],
  designs: [
    { id: 'minimize', label: 'Minimize', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'minimize-2', label: 'Minimize 2', motion: 'Its 3 parts stretch and fade, each in its turn.' },
    { id: 'minimize-3', label: 'Minimize 3', motion: 'Its 4 parts slide, stretch and fade, each in its turn.' },
  ],
};
