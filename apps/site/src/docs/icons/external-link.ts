import type { IconDoc } from '../types.ts';

export const externalLink: IconDoc = {
  slug: 'external-link',
  name: 'External link',
  group: 'Interface and layout',
  summary:
    'The external link icon, in 3 designs. Also found as external-link, external, open, new tab, outbound, new window, popup, launch, browser, window.',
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
      motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.',
    },
    {
      id: 'external-link-2',
      label: 'External link 2',
      motion: 'Its 5 parts slide, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'external-link-3',
      label: 'External link 3',
      motion: 'Its 3 parts slide, stretch and fade, each in its turn.',
    },
  ],
};
