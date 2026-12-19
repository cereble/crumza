import type { IconDoc } from '../types.ts';

export const network: IconDoc = {
  slug: 'network',
  name: 'Network',
  group: 'Development',
  summary: 'Shows devices linked to a network.',
  tags: ['network', 'nodes', 'topology', 'connection', 'lan', 'tree', 'servers', 'mesh', 'graph', 'routing'],
  designs: [
    {
      id: 'network',
      label: 'Network',
      motion: 'Each node lights up in turn as the branches swing.',
    },
    {
      id: 'network-2',
      label: 'Hierarchy',
      motion: 'The hierarchy switches to a horizontal layout, keeping the nodes upright.',
    },
    {
      id: 'network-3',
      label: 'Mesh',
      motion: 'The centre link switches between opposite pairs of nodes.',
    },
  ],
};
