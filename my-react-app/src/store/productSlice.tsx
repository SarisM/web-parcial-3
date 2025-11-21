import { createSlice } from "@reduxjs/toolkit";
import type { Product } from "../types/types";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CharacterState {
    products: Product[];
    cartProducts: Product[]
}

const initialState: CharacterState = {
    products: [],
    cartProducts: []
};

const ProductsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
      setProducts: (state, action: PayloadAction<Product[]>) => {
        state.products = action.payload
      },
      addProducts: (state, action: PayloadAction<Product>) => {
        state.products.push(action.payload)
      },
      editProducts: (state, action: PayloadAction<Product>) => {
        const index = state.products.findIndex(products => products.id === action.payload.id)
        if (index !== -1) {
          state.products[index] = action.payload
        }
      },
      addToCart: (state, action: PayloadAction<Product>) => {
        state.cartProducts = [...state.cartProducts, action.payload]
      },
      deleteProducts: (state, action: PayloadAction<number>) => {
        state.products = state.products.filter(product => product.id !== action.payload)
      },
    }
  })

export const { setProducts, addProducts, editProducts, deleteProducts, addToCart } = ProductsSlice.actions;
export default ProductsSlice.reducer;