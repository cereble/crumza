import type { IconDoc } from '../types.ts';

export const wifi: IconDoc = {
  slug: 'wifi',
  name: 'Wi-Fi',
  group: 'More',
  summary:
    'The wi-fi icon, in 3 designs. Also found as wifi, signal, network, wireless, connection, broadcast, radio, router, hotspot, modem.',
  tags: ['wifi', 'signal', 'network', 'wireless', 'connection', 'broadcast', 'radio', 'router', 'hotspot', 'modem'],
  designs: [
    { id: 'wifi', label: 'Wi-Fi', motion: 'Its 4 parts slide, stretch and fade, each in its turn.' },
    { id: 'wifi-2', label: 'Wi-Fi 2', motion: 'Its 5 parts turn, stretch and fade, each in its turn.' },
    { id: 'wifi-3', label: 'Wi-Fi 3', motion: 'Its 7 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
