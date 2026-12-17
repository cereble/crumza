import type { IconDoc } from '../types.ts';

export const sidebar: IconDoc = {
  slug: 'sidebar',
  name: 'Sidebar',
  group: 'Interface and layout',
  summary:
    'The sidebar icon, in 3 designs. Also found as sidebar, navigation, nav, menu, app, profile, avatar, rail, collapsed.',
  tags: ['sidebar', 'navigation', 'nav', 'menu', 'app', 'profile', 'avatar', 'rail', 'collapsed'],
  designs: [
    { id: 'sidebar', label: 'Sidebar', motion: 'Its 7 parts slide, stretch and fade, each in its turn.' },
    { id: 'sidebar-2', label: 'Sidebar 2', motion: 'Its 5 parts slide, stretch and fade, each in its turn.' },
    { id: 'sidebar-3', label: 'Sidebar 3', motion: 'Its 7 parts slide, stretch and fade, each in its turn.' },
  ],
};
