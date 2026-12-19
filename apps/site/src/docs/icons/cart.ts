import type { IconDoc } from '../types.ts';

export const cart: IconDoc = {
  slug: 'cart',
  name: 'Cart',
  group: 'Shopping',
  summary: 'Opens items ready for checkout.',
  tags: ['cart', 'shopping', 'buy', 'checkout', 'basket', 'add', 'plus', 'trolley', 'dolly', 'delivery', 'parcel'],
  designs: [
    {
      id: 'cart',
      label: 'Cart',
      motion: 'A parcel drops into the cart and the three bars fold into a check mark.',
    },
    {
      id: 'cart-2',
      label: 'Cart plus',
      motion: 'The cart tips back to catch a tumbling box. The plus springs open on landing.',
    },
    {
      id: 'cart-3',
      label: 'Handcart',
      motion: 'The handcart tips back and rolls forward. The parcel slides along the shelf and settles.',
    },
  ],
};
