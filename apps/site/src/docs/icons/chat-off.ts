import type { IconDoc } from '../types.ts';

export const chatOff: IconDoc = {
  slug: 'chat-off',
  name: 'Chat off',
  group: 'Communication',
  summary: 'Mutes a conversation.',
  tags: ['chat', 'off', 'mutes', 'conversation'],
  designs: [
    {
      id: 'chat-off',
      label: 'Chat off',
      motion: 'The slash pulls back, then sweeps down and lifts the top of the bubble.',
    },
  ],
};
