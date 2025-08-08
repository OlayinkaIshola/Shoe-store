import axios from 'axios'
import { mockData } from './mockData'

// Create axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Mock API functions (for development without backend)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Auth API
export const authAPI = {
  login: async ({ email, password }) => {
    await delay(1000) // Simulate network delay
    
    // Mock authentication
    const user = mockData.users.find(u => u.email === email)
    if (user && password === 'password123') {
      const token = 'mock-jwt-token-' + Date.now()
      localStorage.setItem('token', token)
      return {
        data: {
          user: { id: user.id, name: user.name, email: user.email },
          token
        }
      }
    }
    throw new Error('Invalid credentials')
  },
  
  register: async (userData) => {
    await delay(1000)
    
    // Check if user already exists
    const existingUser = mockData.users.find(u => u.email === userData.email)
    if (existingUser) {
      throw new Error('User already exists')
    }
    
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    }
    
    mockData.users.push(newUser)
    const token = 'mock-jwt-token-' + Date.now()
    localStorage.setItem('token', token)
    
    return {
      data: {
        user: { id: newUser.id, name: newUser.name, email: newUser.email },
        token
      }
    }
  },
  
  forgotPassword: async ({ email }) => {
    await delay(1000)
    return { data: { message: 'Password reset email sent' } }
  },
  
  resetPassword: async ({ token, password }) => {
    await delay(1000)
    return { data: { message: 'Password reset successful' } }
  }
}

// Products API
export const productsAPI = {
  getProducts: async (params = {}) => {
    await delay(500)
    
    let products = [...mockData.products]
    
    // Apply filters
    if (params.category) {
      products = products.filter(p => p.category.toLowerCase() === params.category.toLowerCase())
    }
    
    if (params.search) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(params.search.toLowerCase()) ||
        p.description.toLowerCase().includes(params.search.toLowerCase())
      )
    }
    
    if (params.minPrice || params.maxPrice) {
      products = products.filter(p => {
        const price = p.price
        return (!params.minPrice || price >= params.minPrice) &&
               (!params.maxPrice || price <= params.maxPrice)
      })
    }
    
    // Apply sorting
    if (params.sortBy) {
      products.sort((a, b) => {
        switch (params.sortBy) {
          case 'price-low':
            return a.price - b.price
          case 'price-high':
            return b.price - a.price
          case 'name':
            return a.name.localeCompare(b.name)
          case 'newest':
          default:
            return new Date(b.createdAt) - new Date(a.createdAt)
        }
      })
    }
    
    // Apply pagination
    const page = params.page || 1
    const limit = params.limit || 12
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProducts = products.slice(startIndex, endIndex)
    
    return {
      data: {
        products: paginatedProducts,
        totalProducts: products.length,
        totalPages: Math.ceil(products.length / limit),
        currentPage: page
      }
    }
  },
  
  getProductById: async (id) => {
    await delay(300)
    const product = mockData.products.find(p => p.id === id)
    if (!product) {
      throw new Error('Product not found')
    }
    return { data: product }
  },
  
  searchProducts: async (query) => {
    await delay(500)
    const products = mockData.products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    )
    return { data: { products } }
  },
  
  getCategories: async () => {
    await delay(300)
    return { data: mockData.categories }
  }
}

// User API
export const userAPI = {
  updateProfile: async (userData) => {
    await delay(1000)
    return { data: userData }
  },
  
  changePassword: async ({ currentPassword, newPassword }) => {
    await delay(1000)
    return { data: { message: 'Password changed successfully' } }
  },
  
  updateAddress: async (addressData) => {
    await delay(1000)
    return { data: [addressData] }
  },
  
  deleteAccount: async () => {
    await delay(1000)
    localStorage.removeItem('token')
    return { data: { message: 'Account deleted successfully' } }
  }
}

// Orders API
export const ordersAPI = {
  createOrder: async (orderData) => {
    await delay(1000)
    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    mockData.orders.unshift(newOrder)
    return { data: newOrder }
  },
  
  getOrders: async (params = {}) => {
    await delay(500)
    const page = params.page || 1
    const limit = params.limit || 10
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const orders = mockData.orders.slice(startIndex, endIndex)
    
    return {
      data: {
        orders,
        totalOrders: mockData.orders.length,
        totalPages: Math.ceil(mockData.orders.length / limit),
        currentPage: page
      }
    }
  },
  
  getOrderById: async (id) => {
    await delay(300)
    const order = mockData.orders.find(o => o.id === id)
    if (!order) {
      throw new Error('Order not found')
    }
    return { data: order }
  },
  
  cancelOrder: async (id) => {
    await delay(1000)
    const order = mockData.orders.find(o => o.id === id)
    if (!order) {
      throw new Error('Order not found')
    }
    order.status = 'cancelled'
    order.updatedAt = new Date().toISOString()
    return { data: order }
  },
  
  trackOrder: async (id) => {
    await delay(500)
    return {
      data: {
        orderId: id,
        status: 'shipped',
        trackingNumber: 'TRK' + Date.now(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        updates: [
          { status: 'Order placed', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
          { status: 'Processing', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
          { status: 'Shipped', date: new Date().toISOString() }
        ]
      }
    }
  }
}

export default api
