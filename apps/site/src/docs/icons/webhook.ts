import type { IconDoc } from '../types.ts';

export const webhook: IconDoc = {
  slug: 'webhook',
  name: 'Webhook',
  group: 'Development',
  summary: 'Sends an event to another service.',
  tags: ['webhook', 'hook', 'event', 'api', 'callback', 'signal', 'trigger', 'catch', 'route', 'relay', 'nodes'],
  designs: [
    {
      id: 'webhook',
      label: 'Webhook',
      motion: 'Three hooks meet and pass a signal from one loop to the next.',
    },
    {
      id: 'webhook-2',
      label: 'Hook',
      motion: 'The hook pulls back and swings up, sending two waves from its tip.',
    },
    {
      id: 'webhook-3',
      label: 'Nodes',
      motion: 'The top node pushes right, the middle slides left and the last springs forward.',
    },
  ],
};
