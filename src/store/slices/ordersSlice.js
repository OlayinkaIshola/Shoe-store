import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  orders: [],
  currentOrder: null,
  orderHistory: [],
  trackingInfo: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalOrders: 0,
  },
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null
    },
    
    clearTrackingInfo: (state) => {
      state.trackingInfo = null
    },
    
    setCurrentPage: (state, action) => {
      state.pagination.currentPage = action.payload
    },
    
    clearError: (state) => {
      state.error = null
    },
    
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload
      const order = state.orders.find(order => order.id === orderId)
      if (order) {
        order.status = status
        order.updatedAt = new Date().toISOString()
      }
      
      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder.status = status
        state.currentOrder.updatedAt = new Date().toISOString()
      }
    },
  },

})

export const {
  clearCurrentOrder,
  clearTrackingInfo,
  setCurrentPage,
  clearError,
  updateOrderStatus,
} = ordersSlice.actions

export default ordersSlice.reducer
