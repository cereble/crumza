import type { IconDoc } from '../types.ts';

export const bell: IconDoc = {
  slug: 'bell',
  name: 'Bell',
  group: 'Navigation',
  summary: 'Signals new notifications.',
  tags: ['bell', 'notification', 'alert', 'ring'],
  designs: [
    {
      id: 'bell',
      label: 'Bell',
      motion: 'The clapper catches each swing as light sweeps across the dome.',
    },
    {
      id: 'bell-2',
      label: 'Concierge bell',
      motion: 'Each press rocks the dome and sends a chime outwards.',
    },
  ],
  notes: [
    'To ring the bell when a notification arrives, play it from code: in React turn <code>playing</code> true, in plain HTML call <code>play(icon)</code>.',
  ],
};
