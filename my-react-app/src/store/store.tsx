import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import ProductsSlice from './productSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    product: ProductsSlice
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch