import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalItems: 0,
  totalAmount: 0,
  discountCode: null,
  discountAmount: 0,
  shippingCost: 0,
  finalAmount: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size, color, quantity = 1 } = action.payload
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && 
                item.size === size && 
                item.color === color
      )

      if (existingItemIndex >= 0) {
        state.items[existingItemIndex].quantity += quantity
      } else {
        state.items.push({
          id: `${product.id}-${size}-${color}`,
          product,
          size,
          color,
          quantity,
          price: product.price,
        })
      }
      
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    removeFromCart: (state, action) => {
      const itemId = action.payload
      state.items = state.items.filter(item => item.id !== itemId)
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    updateQuantity: (state, action) => {
      const { itemId, quantity } = action.payload
      const item = state.items.find(item => item.id === itemId)
      
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => item.id !== itemId)
        } else {
          item.quantity = quantity
        }
      }
      
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    clearCart: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalAmount = 0
      state.discountCode = null
      state.discountAmount = 0
      state.finalAmount = 0
    },
    
    applyDiscountCode: (state, action) => {
      const { code, discountPercentage, discountAmount } = action.payload
      state.discountCode = code
      
      if (discountPercentage) {
        state.discountAmount = (state.totalAmount * discountPercentage) / 100
      } else if (discountAmount) {
        state.discountAmount = discountAmount
      }
      
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    removeDiscountCode: (state) => {
      state.discountCode = null
      state.discountAmount = 0
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    updateShippingCost: (state, action) => {
      state.shippingCost = action.payload
      cartSlice.caseReducers.calculateTotals(state)
    },
    
    calculateTotals: (state) => {
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalAmount = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
      
      // Apply free shipping for orders over $100
      if (state.totalAmount >= 100) {
        state.shippingCost = 0
      } else if (state.totalAmount > 0) {
        state.shippingCost = 10 // Default shipping cost
      }
      
      state.finalAmount = Math.max(0, state.totalAmount - state.discountAmount + state.shippingCost)
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyDiscountCode,
  removeDiscountCode,
  updateShippingCost,
  calculateTotals,
} = cartSlice.actions

export default cartSlice.reducer
