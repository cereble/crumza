import type { IconDoc } from '../types.ts';

export const shieldCheck: IconDoc = {
  slug: 'shield-check',
  name: 'Shield check',
  group: 'Security',
  summary: 'Confirms that protection is active.',
  tags: ['shield', 'check', 'verified', 'secure', 'protected', 'badge', 'certified', 'approved', 'safe'],
  designs: [
    {
      id: 'shield-check',
      label: 'Shield check',
      motion: 'The checkmark folds into a padlock that clicks shut inside the shield.',
    },
    {
      id: 'shield-check-2',
      label: 'Verification seal',
      motion: 'The seal and shield turn opposite ways as the checkmark snaps into place.',
    },
    {
      id: 'shield-check-3',
      label: 'Approval mark',
      motion: 'The checkmark tucks inside the shield, then springs past the rim.',
    },
  ],
};
