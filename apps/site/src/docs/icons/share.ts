import type { IconDoc } from '../types.ts';

export const share: IconDoc = {
  slug: 'share',
  name: 'Share',
  group: 'Actions and editing',
  summary:
    'The share icon, in 3 designs. Also found as share, network, connect, send, forward, reply, upload, external, open, out.',
  tags: ['share', 'network', 'connect', 'send', 'forward', 'reply', 'upload', 'external', 'open', 'out'],
  designs: [
    { id: 'share', label: 'Share', motion: 'Its 5 parts slide, stretch and draw themselves, each in its turn.' },
    { id: 'share-2', label: 'Share 2', motion: 'Its 3 parts slide, stretch and fade, each in its turn.' },
    { id: 'share-3', label: 'Share 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
