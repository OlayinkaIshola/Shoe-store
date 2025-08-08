import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find(item => item.id === product.id)
      
      if (!existingItem) {
        state.items.push({
          ...product,
          addedAt: new Date().toISOString(),
        })
      }
    },
    
    removeFromWishlist: (state, action) => {
      const productId = action.payload
      state.items = state.items.filter(item => item.id !== productId)
    },
    
    clearWishlist: (state) => {
      state.items = []
    },
    
    toggleWishlist: (state, action) => {
      const product = action.payload
      const existingItemIndex = state.items.findIndex(item => item.id === product.id)
      
      if (existingItemIndex >= 0) {
        state.items.splice(existingItemIndex, 1)
      } else {
        state.items.push({
          ...product,
          addedAt: new Date().toISOString(),
        })
      }
    },
  },
})

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  toggleWishlist,
} = wishlistSlice.actions

export default wishlistSlice.reducer
