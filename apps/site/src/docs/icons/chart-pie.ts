import type { IconDoc } from '../types.ts';

export const chartPie: IconDoc = {
  slug: 'chart-pie',
  name: 'Chart pie',
  group: 'Business',
  summary: 'Compares each share with the whole.',
  tags: ['chart', 'pie', 'graph', 'analytics', 'share', 'wedges', 'segments', 'donut', 'ring'],
  designs: [
    {
      id: 'chart-pie',
      label: 'Chart pie',
      motion: 'The chart turns a quarter circle as one slice lifts out and clicks back into place.',
    },
    {
      id: 'chart-pie-2',
      label: 'Pie segments',
      motion: 'One wedge lifts as the other two trade sizes.',
    },
    {
      id: 'chart-pie-3',
      label: 'Donut',
      motion: 'The two arcs pull apart to reveal a bar chart.',
    },
  ],
};
