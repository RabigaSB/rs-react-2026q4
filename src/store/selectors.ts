import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';
import type { Product } from '../types/product';

export interface CartDetails {
  id: number;
  quantity: number;
  product: Product;
  subtotal: number;
}

export const selectProducts = (state: RootState) => state.products.items;
export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartDetails = createSelector(
  [selectProducts, selectCartItems],
  (products, cartItems): CartDetails[] =>
    cartItems.flatMap((item) => {
      const product = products.find((candidate) => candidate.id === item.id);
      return product
        ? [
            {
              id: item.id,
              quantity: item.quantity,
              product,
              subtotal: product.price * item.quantity,
            },
          ]
        : [];
    }),
);

export const selectCartItemCount = createSelector([selectCartItems], (cartItems) =>
  cartItems.reduce((count, item) => count + item.quantity, 0),
);

export const selectCartTotal = createSelector([selectCartDetails], (cartDetails) =>
  cartDetails.reduce((total, item) => total + item.subtotal, 0),
);
