import type { IconDoc } from '../types.ts';

export const volume: IconDoc = {
  slug: 'volume',
  name: 'Volume',
  group: 'Communication and media',
  summary:
    'The volume icon, in 3 designs. Also found as volume, sound, speaker, audio, megaphone, announce, loud, levels, bars, equalizer.',
  tags: ['volume', 'sound', 'speaker', 'audio', 'megaphone', 'announce', 'loud', 'levels', 'bars', 'equalizer'],
  designs: [
    { id: 'volume', label: 'Volume', motion: 'Its 3 parts slide and stretch, each in its turn.' },
    { id: 'volume-2', label: 'Volume 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'volume-3', label: 'Volume 3', motion: 'Its 5 parts stretch and fade, each in its turn.' },
  ],
};
