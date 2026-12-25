import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchProducts } from '../services/productsApi';
import type { Product } from '../types/product';

export interface ProductsState {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchProductsFromApi = createAsyncThunk(
  'products/fetchProducts',
  (_: undefined, { signal }) => fetchProducts(signal),
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsFromApi.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductsFromApi.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProductsFromApi.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load products';
      });
  },
});

export default productsSlice.reducer;
