import type { IconDoc } from '../types.ts';

export const chartLine: IconDoc = {
  slug: 'chart-line',
  name: 'Chart line',
  group: 'Business',
  summary: 'Plots how a value changes over time.',
  tags: ['chart', 'line', 'graph', 'analytics', 'trend', 'points', 'data', 'plot', 'area', 'filled'],
  designs: [
    {
      id: 'chart-line',
      label: 'Chart line',
      motion: 'The marker rolls back along the line, then climbs to a new high.',
    },
    {
      id: 'chart-line-2',
      label: 'Data points',
      motion: 'The graph reverses its slope, then the last point springs up to a new high.',
    },
    {
      id: 'chart-line-3',
      label: 'Area plot',
      motion: 'The two layers dip and rise in turn, then settle together.',
    },
  ],
};
