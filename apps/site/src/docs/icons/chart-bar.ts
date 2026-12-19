import type { IconDoc } from '../types.ts';

export const chartBar: IconDoc = {
  slug: 'chart-bar',
  name: 'Chart bar',
  group: 'Business',
  summary: 'Compares values across categories.',
  tags: ['chart', 'bar', 'graph', 'analytics', 'statistics', 'horizontal', 'ranking', 'tile', 'report'],
  designs: [
    {
      id: 'chart-bar',
      label: 'Chart bar',
      motion: 'The outer bars take turns in the lead, then the middle bar springs back.',
    },
    {
      id: 'chart-bar-2',
      label: 'Horizontal bars',
      motion: 'The bars line up. The bottom bar takes the lead until the top bar springs back.',
    },
    {
      id: 'chart-bar-3',
      label: 'Bar chart tile',
      motion: 'The bars lean into a rising line, then stand back up from right to left.',
    },
  ],
};
