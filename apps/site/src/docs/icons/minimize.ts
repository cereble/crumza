import type { IconDoc } from '../types.ts';

export const minimize: IconDoc = {
  slug: 'minimize',
  name: 'Minimize',
  group: 'Layout',
  summary: 'Restores a view to its previous size.',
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
    {
      id: 'minimize',
      label: 'Minimize',
      motion: 'The four corners fold into a small window around a minus sign, then spring apart.',
    },
    {
      id: 'minimize-2',
      label: 'Small window',
      motion: 'The minus bends down to fold the window, then points up to open it again.',
    },
    {
      id: 'minimize-3',
      label: 'Picture in picture',
      motion: 'The mini player docks in two other corners. The arrow follows it home.',
    },
  ],
};
