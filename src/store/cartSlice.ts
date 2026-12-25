import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<number>) {
      const item = state.items.find((cartItem) => cartItem.id === action.payload);
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ id: action.payload, quantity: 1 });
      }
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.items.find((cartItem) => cartItem.id === action.payload.id);
      if (!item) return;

      if (action.payload.quantity <= 0) {
        state.items = state.items.filter((cartItem) => cartItem.id !== action.payload.id);
      } else {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const { addItem, removeItem, setQuantity } = cartSlice.actions;
export default cartSlice.reducer;
