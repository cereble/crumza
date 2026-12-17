import type { IconDoc } from '../types.ts';

export const cart: IconDoc = {
  slug: 'cart',
  name: 'Cart',
  group: 'More',
  summary:
    'The cart icon, in 3 designs. Also found as cart, shopping, buy, checkout, basket, add, plus, trolley, dolly, delivery, parcel.',
  tags: ['cart', 'shopping', 'buy', 'checkout', 'basket', 'add', 'plus', 'trolley', 'dolly', 'delivery', 'parcel'],
  designs: [
    { id: 'cart', label: 'Cart', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'cart-2', label: 'Cart 2', motion: 'Its 6 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'cart-3', label: 'Cart 3', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
