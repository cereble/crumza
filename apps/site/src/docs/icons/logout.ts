import type { IconDoc } from '../types.ts';

export const logout: IconDoc = {
  slug: 'logout',
  name: 'Log out',
  group: 'User and authentication',
  summary: 'The log out icon, in 3 designs. Also found as logout, sign out, exit, leave, power, off, shutdown, circle.',
  tags: ['logout', 'sign out', 'exit', 'leave', 'power', 'off', 'shutdown', 'circle'],
  designs: [
    { id: 'logout', label: 'Log out', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'logout-2', label: 'Log out 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'logout-3', label: 'Log out 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
