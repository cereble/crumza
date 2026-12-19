import type { IconDoc } from '../types.ts';

export const sidebar: IconDoc = {
  slug: 'sidebar',
  name: 'Sidebar',
  group: 'Layout',
  summary: 'Shows or hides a side panel.',
  tags: ['sidebar', 'navigation', 'nav', 'menu', 'app', 'profile', 'avatar', 'rail', 'collapsed'],
  designs: [
    {
      id: 'sidebar',
      label: 'Sidebar',
      motion: 'The sidebar slides open and three menu labels appear in sequence.',
    },
    {
      id: 'sidebar-2',
      label: 'Navigation rail',
      motion: 'The rail docks at the top while the menu stays upright.',
    },
    {
      id: 'sidebar-3',
      label: 'Side panel',
      motion: 'The tab switches sides and the panel follows with a bounce.',
    },
  ],
};
