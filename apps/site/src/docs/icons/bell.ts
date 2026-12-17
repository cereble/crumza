import type { IconDoc } from '../types.ts';

export const bell: IconDoc = {
  slug: 'bell',
  name: 'Bell',
  group: 'Navigation and layout',
  summary: 'Opens notifications. A hanging bell, or a desk bell.',
  tags: ['bell', 'notification', 'alert', 'ring'],
  designs: [
    {
      id: 'bell',
      label: 'Bell',
      motion: 'The bell swings from side to side, its clapper a beat behind, and sound waves open on either side.',
    },
    {
      id: 'bell-2',
      label: 'Bell 2',
      motion: 'A desk bell: its button presses down twice, the dome squashes with each ding, and the bell shivers.',
    },
  ],
  notes: [
    'To ring the bell when a notification arrives, play it from code: in React turn <code>playing</code> true, in plain HTML call <code>play(icon)</code>.',
  ],
};
