import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  profile: null,
  addresses: [],
  preferences: {
    newsletter: true,
    notifications: true,
    theme: 'light',
  },
  isLoading: false,
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload
    },
    
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload }
    },
    
    addAddress: (state, action) => {
      state.addresses.push(action.payload)
    },
    
    removeAddress: (state, action) => {
      const addressId = action.payload
      state.addresses = state.addresses.filter(address => address.id !== addressId)
    },
    
    setDefaultAddress: (state, action) => {
      const addressId = action.payload
      state.addresses = state.addresses.map(address => ({
        ...address,
        isDefault: address.id === addressId
      }))
    },
    
    clearUserData: (state) => {
      state.profile = null
      state.addresses = []
      state.preferences = initialState.preferences
      state.error = null
    },
    
    clearError: (state) => {
      state.error = null
    },
  },

})

export const {
  setProfile,
  updatePreferences,
  addAddress,
  removeAddress,
  setDefaultAddress,
  clearUserData,
  clearError,
} = userSlice.actions

export default userSlice.reducer
