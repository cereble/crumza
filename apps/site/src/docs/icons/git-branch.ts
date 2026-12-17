import type { IconDoc } from '../types.ts';

export const gitBranch: IconDoc = {
  slug: 'git-branch',
  name: 'Git branch',
  group: 'Development and devices',
  summary: 'A branch in version control. A fork in the work, or a new line of commits.',
  tags: ['git', 'branch', 'version control', 'fork', 'merge'],
  designs: [
    {
      id: 'git-branch',
      label: 'Git branch',
      motion: 'The trunk redraws, then a branch grows out of the lower commit and a new commit pops onto its tip.',
    },
  ],
};
