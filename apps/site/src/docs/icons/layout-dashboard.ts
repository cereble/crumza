import type { IconDoc } from '../types.ts';

export const layoutDashboard: IconDoc = {
  slug: 'layout-dashboard',
  name: 'Dashboard',
  group: 'Layout',
  summary: 'Arranges an overview of panels.',
  tags: ['dashboard', 'layout', 'grid', 'panels', 'widgets', 'tiles', 'panel', 'sidebar'],
  designs: [
    {
      id: 'layout-dashboard',
      label: 'Dashboard',
      motion: 'The panels trade heights as the left column leads the right.',
    },
    {
      id: 'layout-dashboard-2',
      label: 'Dashboard blocks',
      motion: 'The wide tiles turn upright as the small squares make room.',
    },
    {
      id: 'layout-dashboard-3',
      label: 'Dashboard window',
      motion: 'The sidebar widens, then the upper panel grows taller.',
    },
  ],
};
