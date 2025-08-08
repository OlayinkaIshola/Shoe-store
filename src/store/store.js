import { configureStore } from '@reduxjs/toolkit'

// Import slices
import authSlice from './slices/authSlice'
import cartSlice from './slices/cartSlice'
import wishlistSlice from './slices/wishlistSlice'
import productsSlice from './slices/productsSlice'
import userSlice from './slices/userSlice'
import ordersSlice from './slices/ordersSlice'

// Configure store
export const store = configureStore({
  reducer: {
    auth: authSlice,
    cart: cartSlice,
    wishlist: wishlistSlice,
    products: productsSlice,
    user: userSlice,
    orders: ordersSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
})

// For now, we'll skip persistence to get the app working
export const persistor = null

// Export types for TypeScript (if needed later)
export const RootState = store.getState
export const AppDispatch = store.dispatch
