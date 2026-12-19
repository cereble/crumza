import type { IconDoc } from '../types.ts';

export const download: IconDoc = {
  slug: 'download',
  name: 'Download',
  group: 'Actions',
  summary: 'Saves a file to this device.',
  tags: ['download', 'save', 'arrow', 'import', 'cloud', 'sync', 'line', 'bottom'],
  designs: [
    {
      id: 'download',
      label: 'Download',
      motion: 'The arrow lands in the tray, then folds into a check.',
    },
    {
      id: 'download-2',
      label: 'Cloud download',
      motion: 'The arrow drops from the cloud. Its tip extends into a check as the file lands.',
    },
    {
      id: 'download-3',
      label: 'Save to device',
      motion: 'The bar flexes under the falling arrow and springs back.',
    },
  ],
};
