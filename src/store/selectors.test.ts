import { selectCartDetails, selectCartItemCount, selectCartTotal } from './selectors';
import type { RootState } from './store';

const product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'Test',
  category: 'test',
  image: 'test.jpg',
  rating: { rate: 5, count: 1 },
};

const state = {
  products: { items: [product], status: 'succeeded', error: null },
  cart: { items: [{ id: 1, quantity: 3 }] },
} satisfies RootState;

describe('cart selectors', () => {
  it('derives cart details from products and cart items', () => {
    expect(selectCartDetails(state)).toEqual([{ id: 1, quantity: 3, product, subtotal: 37.5 }]);
  });

  it('derives item count and total', () => {
    expect(selectCartItemCount(state)).toBe(3);
    expect(selectCartTotal(state)).toBe(37.5);
  });
});
