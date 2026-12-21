import type { IconDoc } from '../types.ts';

export const bell: IconDoc = {
  slug: 'bell',
  name: 'Bell',
  group: 'Navigation',
  summary: 'Signals new notifications.',
  tags: ['bell', 'notification', 'alert', 'ring'],
  motion: 'The clapper catches each swing as light sweeps across the dome.',
  notes: [
    'To ring the bell when a notification arrives, play it from code: in React turn <code>playing</code> true, in plain HTML call <code>play(icon)</code>.',
  ],
};
