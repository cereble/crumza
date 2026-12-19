import type { IconDoc } from '../types.ts';

export const trendingUp: IconDoc = {
  slug: 'trending-up',
  name: 'Trending up',
  group: 'Business',
  summary: 'Highlights a rise in a metric.',
  tags: ['trending', 'up', 'growth', 'rise', 'increase', 'chart', 'axes', 'bars', 'profit'],
  designs: [
    {
      id: 'trending-up',
      label: 'Trending up',
      motion: 'The line dips, then springs upward to a new high.',
    },
    {
      id: 'trending-up-2',
      label: 'Growth chart',
      motion: 'The line levels off, then shoots up to meet a rising dotted target.',
    },
    {
      id: 'trending-up-3',
      label: 'Upward steps',
      motion: 'The bars line up, then drop in sequence. The last bar springs up with the arrow.',
    },
  ],
};
