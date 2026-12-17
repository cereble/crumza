import type { IconDoc } from '../types.ts';

export const login: IconDoc = {
  slug: 'login',
  name: 'Log in',
  group: 'User and authentication',
  summary:
    'The log in icon, in 3 designs. Also found as login, log in, sign in, enter, key, unlock, credentials, password, field, pin.',
  tags: ['login', 'log in', 'sign in', 'enter', 'key', 'unlock', 'credentials', 'password', 'field', 'pin'],
  designs: [
    { id: 'login', label: 'Log in', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'login-2', label: 'Log in 2', motion: 'Its 2 parts slide, stretch and fade, each in its turn.' },
    { id: 'login-3', label: 'Log in 3', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
