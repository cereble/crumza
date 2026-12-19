import type { IconDoc } from '../types.ts';

export const warning: IconDoc = {
  slug: 'warning',
  name: 'Warning',
  group: 'Status',
  summary: 'Flags a risk before a consequential action.',
  tags: ['warning', 'flags', 'risk', 'before', 'consequential', 'action'],
  designs: [
    {
      id: 'warning',
      label: 'Warning',
      motion: 'The triangle lifts and rocks as the exclamation mark swings inside.',
    },
  ],
};
