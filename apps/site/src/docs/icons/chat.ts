import type { IconDoc } from '../types.ts';

export const chat: IconDoc = {
  slug: 'chat',
  name: 'Chat',
  group: 'Communication and media',
  summary:
    'The chat icon, in 3 designs. Also found as chat, message, comment, talk, bubble, square, text, conversation, reply, bubbles.',
  tags: ['chat', 'message', 'comment', 'talk', 'bubble', 'square', 'text', 'conversation', 'reply', 'bubbles'],
  designs: [
    { id: 'chat', label: 'Chat', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'chat-2', label: 'Chat 2', motion: 'Its 4 parts turn, stretch, fade and draw themselves, each in its turn.' },
    { id: 'chat-3', label: 'Chat 3', motion: 'Its 9 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
