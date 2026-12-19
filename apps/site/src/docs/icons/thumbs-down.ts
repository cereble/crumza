import type { IconDoc } from '../types.ts';

export const thumbsDown: IconDoc = {
  slug: 'thumbs-down',
  name: 'Thumbs down',
  group: 'Objects',
  summary: 'Gives negative feedback.',
  tags: ['thumbs down', 'dislike', 'disapprove', 'bad', 'downvote', 'slam', 'badge', 'reject', 'button'],
  designs: [
    {
      id: 'thumbs-down',
      label: 'Thumbs down',
      motion: 'The thumb snaps down and shakes from side to side.',
    },
    {
      id: 'thumbs-down-2',
      label: 'Dislike',
      motion: 'The thumb drops and a −1 bounces below the cuff.',
    },
    {
      id: 'thumbs-down-3',
      label: 'Dislike tile',
      motion: 'The key lifts, clicks down under the thumb and springs back.',
    },
  ],
};
