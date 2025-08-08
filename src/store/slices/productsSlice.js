import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products: [],
  currentProduct: null,
  categories: [],
  searchResults: [],
  featuredProducts: [],
  filters: {
    category: '',
    priceRange: [0, 1000],
    sizes: [],
    colors: [],
    brands: [],
    gender: '',
  },
  sorting: {
    sortBy: 'newest',
    order: 'desc',
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    productsPerPage: 12,
  },
  isLoading: false,
  error: null,
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.currentPage = 1 // Reset to first page when filters change
    },
    
    clearFilters: (state) => {
      state.filters = initialState.filters
      state.pagination.currentPage = 1
    },
    
    setSorting: (state, action) => {
      state.sorting = { ...state.sorting, ...action.payload }
      state.pagination.currentPage = 1 // Reset to first page when sorting changes
    },
    
    setCurrentPage: (state, action) => {
      state.pagination.currentPage = action.payload
    },
    
    clearCurrentProduct: (state) => {
      state.currentProduct = null
    },
    
    clearSearchResults: (state) => {
      state.searchResults = []
    },
    
    clearError: (state) => {
      state.error = null
    },
  },

})

export const {
  setFilters,
  clearFilters,
  setSorting,
  setCurrentPage,
  clearCurrentProduct,
  clearSearchResults,
  clearError,
} = productsSlice.actions

export default productsSlice.reducer
