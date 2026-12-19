import type { IconDoc } from '../types.ts';

export const logout: IconDoc = {
  slug: 'logout',
  name: 'Log out',
  group: 'People',
  summary: 'Ends the current session.',
  tags: ['logout', 'sign out', 'exit', 'leave', 'power', 'off', 'shutdown', 'circle'],
  designs: [
    {
      id: 'logout',
      label: 'Log out',
      motion: 'The handle dips and the door swings open. The arrow slips through before the door bounces shut.',
    },
    {
      id: 'logout-2',
      label: 'Power',
      motion: 'The power button folds into a switch. The knob clicks off, then springs back into the upright stroke.',
    },
    {
      id: 'logout-3',
      label: 'Exit circle',
      motion: 'The arrow draws back and the circle closes around it. The two arcs spring apart to let it out.',
    },
  ],
};
