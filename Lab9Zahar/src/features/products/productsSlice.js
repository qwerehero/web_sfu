import { createSlice, nanoid } from '@reduxjs/toolkit';

const productsSlice = createSlice({
  name: 'products',
  initialState: [],
  reducers: {
    productAdded: {
      reducer(state, action) { state.push(action.payload); },
      prepare(product) {
        return { payload: { id: nanoid(), name: product.name.trim(), price: Number(product.price), quantity: Number(product.quantity) } };
      },
    },
    productUpdated(state, action) {
      const product = state.find((item) => item.id === action.payload.id);
      if (product) {
        product.name = action.payload.name.trim();
        product.price = Number(action.payload.price);
        product.quantity = Number(action.payload.quantity);
      }
    },
    productDeleted(state, action) {
      return state.filter((product) => product.id !== action.payload);
    },
  },
});

export const { productAdded, productUpdated, productDeleted } = productsSlice.actions;
export const selectProducts = (state) => state.products;
export const selectProductsTotal = (state) => state.products.reduce((sum, product) => sum + product.price * product.quantity, 0);
export default productsSlice.reducer;
