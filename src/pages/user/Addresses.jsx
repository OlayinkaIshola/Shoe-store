import { useState } from 'react'
import { 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Home, 
  Building, 
  Star,
  Check
} from 'lucide-react'

const Addresses = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      isDefault: true,
      name: 'Home',
      fullName: 'John Doe',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567'
    },
    {
      id: 2,
      type: 'work',
      isDefault: false,
      name: 'Work',
      fullName: 'John Doe',
      street: '456 Business Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      country: 'United States',
      phone: '+1 (555) 987-6543'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)

  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://via.placeholder.com/100x100/3B82F6/FFFFFF?text=JD',
    memberSince: '2023-01-15'
  }

  const handleSetDefault = (addressId) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === addressId
    })))
  }

  const handleDeleteAddress = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter(addr => addr.id !== addressId))
    }
  }

  const getAddressIcon = (type) => {
    switch (type) {
      case 'home':
        return <Home className="w-5 h-5" />
      case 'work':
        return <Building className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">My Addresses</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your shipping and billing addresses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Member since {new Date(user.memberSince).getFullYear()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Total Addresses</span>
                  <span className="text-lg font-bold text-primary-500">{addresses.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Default Address</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {addresses.find(addr => addr.isDefault)?.name || 'None'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Add Address Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={20} />
                Add New Address
              </button>
            </div>

            {/* Addresses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((address) => (
                <div key={address.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 relative">
                  {/* Default Badge */}
                  {address.isDefault && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium px-2 py-1 rounded-full">
                        <Star size={12} />
                        Default
                      </span>
                    </div>
                  )}

                  {/* Address Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400">
                      {getAddressIcon(address.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">{address.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{address.fullName}</p>
                    </div>
                  </div>

                  {/* Address Details */}
                  <div className="space-y-1 mb-4">
                    <p className="text-gray-700 dark:text-gray-200">{address.street}</p>
                    <p className="text-gray-700 dark:text-gray-200">
                      {address.city}, {address.state} {address.zipCode}
                    </p>
                    <p className="text-gray-700 dark:text-gray-200">{address.country}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{address.phone}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingAddress(address)}
                        className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(address.id)}
                        className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {!address.isDefault && (
                      <button
                        onClick={() => handleSetDefault(address.id)}
                        className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 flex items-center gap-1"
                      >
                        <Check size={14} />
                        Set as Default
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {addresses.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No addresses found</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Add your first address to get started with faster checkout.
                </p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="btn-primary"
                >
                  Add Your First Address
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Addresses
