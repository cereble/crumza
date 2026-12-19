import type { IconDoc } from '../types.ts';

export const gitBranch: IconDoc = {
  slug: 'git-branch',
  name: 'Git branch',
  group: 'Development',
  summary: 'Starts a branch in version control.',
  tags: ['git', 'branch', 'version control', 'fork', 'merge'],
  designs: [
    {
      id: 'git-branch',
      label: 'Git branch',
      motion: 'The lower commit lights up as a new branch opens to the right.',
    },
  ],
};
