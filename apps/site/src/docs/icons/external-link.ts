import type { IconDoc } from '../types.ts';

export const externalLink: IconDoc = {
  slug: 'external-link',
  name: 'External link',
  group: 'Layout',
  summary: 'Opens a link in another window.',
  tags: [
    'external-link',
    'external',
    'open',
    'new tab',
    'outbound',
    'new window',
    'popup',
    'launch',
    'browser',
    'window',
  ],
  designs: [
    {
      id: 'external-link',
      label: 'External link',
      motion: 'The window tips sideways, then flicks the arrow through its open corner.',
    },
    {
      id: 'external-link-2',
      label: 'Open in window',
      motion: 'The windows slide past each other. The arrow swings up and pulls its window back.',
    },
    {
      id: 'external-link-3',
      label: 'Launch browser',
      motion: 'The arrow springs through the corner. Two lines slide onto the new page.',
    },
  ],
};
