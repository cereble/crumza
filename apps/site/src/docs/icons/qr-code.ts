import type { IconDoc } from '../types.ts';

export const qrCode: IconDoc = {
  slug: 'qr-code',
  name: 'QR code',
  group: 'Devices',
  summary: 'Shows a code for scanning.',
  tags: ['qr', 'code', 'scanning'],
  designs: [
    {
      id: 'qr-code',
      label: 'QR code',
      motion: 'The corners part for a scan from left to right, then click back into place.',
    },
  ],
};
