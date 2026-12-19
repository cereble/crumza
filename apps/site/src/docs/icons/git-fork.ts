import type { IconDoc } from '../types.ts';

export const gitFork: IconDoc = {
  slug: 'git-fork',
  name: 'Git fork',
  group: 'Development',
  summary: 'Splits a project into an independent copy.',
  tags: ['git', 'fork', 'splits', 'project', 'independent', 'copy'],
  designs: [
    {
      id: 'git-fork',
      label: 'Git fork',
      motion: 'The fork compresses, then the left and right branches spring apart.',
    },
  ],
};
