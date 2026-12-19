import type { IconDoc } from '../types.ts';

export const share: IconDoc = {
  slug: 'share',
  name: 'Share',
  group: 'Actions',
  summary: 'Shares a link with others.',
  tags: ['share', 'network', 'connect', 'send', 'forward', 'reply', 'upload', 'external', 'open', 'out'],
  designs: [
    {
      id: 'share',
      label: 'Share',
      motion: 'The links fold in, then spring open one after the other.',
    },
    {
      id: 'share-2',
      label: 'Share tray',
      motion: 'The arrow dips, then swings right as the tray follows.',
    },
    {
      id: 'share-3',
      label: 'Send link',
      motion: 'The arrowhead closes the frame as its stem folds into a check.',
    },
  ],
};
