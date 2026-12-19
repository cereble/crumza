import type { IconDoc } from '../types.ts';

export const wifi: IconDoc = {
  slug: 'wifi',
  name: 'Wi-Fi',
  group: 'Devices',
  summary: 'Shows the wireless signal strength.',
  tags: ['wifi', 'signal', 'network', 'wireless', 'connection', 'broadcast', 'radio', 'router', 'hotspot', 'modem'],
  designs: [
    {
      id: 'wifi',
      label: 'Wi-Fi',
      motion: 'The signal sweeps both ways before the bands ripple upward.',
    },
    {
      id: 'wifi-2',
      label: 'Signal',
      motion: 'The centre dot pulses twice, sending waves out to both sides.',
    },
    {
      id: 'wifi-3',
      label: 'Hotspot',
      motion: 'The lights blink as the antenna tilts and springs back, lifting the signal.',
    },
  ],
};
