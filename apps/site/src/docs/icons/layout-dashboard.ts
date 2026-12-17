import type { IconDoc } from '../types.ts';

export const layoutDashboard: IconDoc = {
  slug: 'layout-dashboard',
  name: 'Dashboard',
  group: 'Interface and layout',
  summary:
    'The dashboard icon, in 3 designs. Also found as dashboard, layout, grid, panels, widgets, tiles, panel, sidebar.',
  tags: ['dashboard', 'layout', 'grid', 'panels', 'widgets', 'tiles', 'panel', 'sidebar'],
  designs: [
    {
      id: 'layout-dashboard',
      label: 'Dashboard',
      motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.',
    },
    { id: 'layout-dashboard-2', label: 'Dashboard 2', motion: 'Its 6 parts turn, stretch and fade, each in its turn.' },
    {
      id: 'layout-dashboard-3',
      label: 'Dashboard 3',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
