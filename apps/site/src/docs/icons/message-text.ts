import type { IconDoc } from '../types.ts';

export const messageText: IconDoc = {
  slug: 'message-text',
  name: 'Message text',
  group: 'Communication',
  summary: 'Opens a text conversation.',
  tags: ['message', 'text', 'conversation'],
  designs: [
    {
      id: 'message-text',
      label: 'Message text',
      motion: 'The text scrolls up as a blinking cursor types a new line.',
    },
  ],
};
