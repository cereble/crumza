import type { IconDoc } from '../types.ts';

export const login: IconDoc = {
  slug: 'login',
  name: 'Log in',
  group: 'People',
  summary: 'Signs in to an account.',
  tags: ['login', 'log in', 'sign in', 'enter', 'key', 'unlock', 'credentials', 'password', 'field', 'pin'],
  designs: [
    {
      id: 'login',
      label: 'Log in',
      motion: 'The doorway widens as the arrow darts inside and settles back.',
    },
    {
      id: 'login-2',
      label: 'Password key',
      motion: 'The key turns into place. Three password dots rise one by one and fall away on the return.',
    },
    {
      id: 'login-3',
      label: 'Passcode',
      motion: 'The dots rise in sequence, join into a check and lift the field as the code is accepted.',
    },
  ],
};
