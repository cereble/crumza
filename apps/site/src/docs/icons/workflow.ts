import type { IconDoc } from '../types.ts';

export const workflow: IconDoc = {
  slug: 'workflow',
  name: 'Workflow',
  group: 'Development',
  summary: 'Connects steps in an automated task.',
  tags: ['workflow', 'flow', 'process', 'automation', 'decision', 'flowchart', 'branch', 'merge', 'pipeline', 'nodes'],
  designs: [
    {
      id: 'workflow',
      label: 'Workflow',
      motion: 'A pulse rounds the bend and the next step checks itself off.',
    },
    {
      id: 'workflow-2',
      label: 'Decision',
      motion: 'The branches pivot, shifting the selection from square to circle.',
    },
    {
      id: 'workflow-3',
      label: 'Merge flow',
      motion: 'Two inputs swing together as their dots combine into a diamond.',
    },
  ],
};
