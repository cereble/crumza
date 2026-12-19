import type { IconDoc } from '../types.ts';

export const send: IconDoc = {
  slug: 'send',
  name: 'Send',
  group: 'Communication',
  summary: 'Sends a message.',
  tags: [
    'send',
    'paper plane',
    'share',
    'submit',
    'dart',
    'delivered',
    'checkmark',
    'horizontal',
    'button',
    'circle',
    'confirmation',
  ],
  designs: [
    {
      id: 'send',
      label: 'Send',
      motion: 'The plane pulls back and darts forward. Two trails snap together into a checkmark.',
    },
    {
      id: 'send-2',
      label: 'Paper dart',
      motion: 'The dart dips, banks into a climb and levels off as two curved trails fade behind it.',
    },
    {
      id: 'send-3',
      label: 'Send in circle',
      motion: 'The paper wings fold into a delivery check, then open into a dart again.',
    },
  ],
};
