// src/features/products/productSlice.js
import { createSlice } from "@reduxjs/toolkit";
import products from "./productData";

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: products,
  },
  reducers: {
    // Future reducers for filtering, cart etc
  },
});

export const selectAllProducts = (state) => state.products.items;
export default productSlice.reducer;
