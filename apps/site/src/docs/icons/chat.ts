import type { IconDoc } from '../types.ts';

export const chat: IconDoc = {
  slug: 'chat',
  name: 'Chat',
  group: 'Communication',
  summary: 'Starts a conversation.',
  tags: ['chat', 'message', 'comment', 'talk', 'bubble', 'square', 'text', 'conversation', 'reply', 'bubbles'],
  designs: [
    {
      id: 'chat',
      label: 'Chat',
      motion: 'The typing dots bounce, stretch into a sound wave and settle back.',
    },
    {
      id: 'chat-2',
      label: 'Text bubble',
      motion: 'The text turns into a winking face, then returns to two lines.',
    },
    {
      id: 'chat-3',
      label: 'Conversation',
      motion: 'The typing dots disappear one by one as a heart fills the reply.',
    },
  ],
};
