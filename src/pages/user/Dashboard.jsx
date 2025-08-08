import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  ShoppingBag,
  TrendingUp,
  Calendar,
  Star,
  Eye,
  ChevronRight
} from 'lucide-react'

const Dashboard = () => {
  // Mock user data - in real app this would come from Redux/API
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: null,
    memberSince: '2024-01-15',
    totalOrders: 12,
    totalSpent: 1247.89,
    loyaltyPoints: 2450
  }

  const recentOrders = [
    {
      id: '1001',
      date: '2024-02-15',
      status: 'delivered',
      total: 129.99,
      items: 2,
      image: '/images/BNG-sneakers.jpg'
    },
    {
      id: '1002',
      date: '2024-02-10',
      status: 'shipped',
      total: 89.99,
      items: 1,
      image: '/images/AshSneakers.jpg'
    },
    {
      id: '1003',
      date: '2024-02-05',
      status: 'processing',
      total: 179.99,
      items: 1,
      image: '/images/Black-leather-shoe.jpg'
    }
  ]

  const wishlistItems = [
    { id: '1', name: 'Golden Glamour Heels', price: 124.99, image: '/images/Gold-heels.jpg' },
    { id: '2', name: 'Emerald Green Heels', price: 99.99, image: '/images/Green-heels.jpg' },
    { id: '3', name: 'Silver Evening Heels', price: 114.99, image: '/images/Silver-heels.jpg' }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-blue-100 text-blue-800'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Manage your account, orders, and preferences from your dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {user.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-600">Member since {new Date(user.memberSince).getFullYear()}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2 text-primary-600 bg-primary-50 rounded-lg font-medium"
                >
                  <User size={18} />
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings size={18} />
                  Profile Settings
                </Link>
                <Link
                  to="/orders"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Package size={18} />
                  Order History
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>
                <Link
                  to="/addresses"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MapPin size={18} />
                  Addresses
                </Link>
                <Link
                  to="/payment-methods"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <CreditCard size={18} />
                  Payment Methods
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-800">{user.totalOrders}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                    <p className="text-2xl font-bold text-gray-800">${user.totalSpent.toFixed(2)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Loyalty Points</p>
                    <p className="text-2xl font-bold text-gray-800">{user.loyaltyPoints.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
                  <Link
                    to="/orders"
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1"
                  >
                    View all
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {recentOrders.length > 0 ? (
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <img
                            src={order.image}
                            alt="Order item"
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="font-medium text-gray-800">Order #{order.id}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(order.date).toLocaleDateString()} • {order.items} item{order.items > 1 ? 's' : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                          <p className="font-semibold text-gray-800">${order.total}</p>
                          <Link
                            to={`/orders/${order.id}`}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            <Eye size={18} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No orders yet</p>
                    <Link to="/shop" className="btn-primary">
                      Start Shopping
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Wishlist Preview */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800">Wishlist</h2>
                  <Link
                    to="/wishlist"
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1"
                  >
                    View all
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {wishlistItems.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {wishlistItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <h3 className="font-medium text-gray-800 mb-1 line-clamp-2">{item.name}</h3>
                        <p className="text-primary-600 font-semibold">${item.price}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Your wishlist is empty</p>
                    <Link to="/shop" className="btn-primary">
                      Browse Products
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                  to="/shop"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ShoppingBag className="w-8 h-8 text-primary-600 mb-2" />
                  <span className="text-sm font-medium text-gray-800">Shop Now</span>
                </Link>
                <Link
                  to="/orders"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Package className="w-8 h-8 text-primary-600 mb-2" />
                  <span className="text-sm font-medium text-gray-800">Track Order</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <User className="w-8 h-8 text-primary-600 mb-2" />
                  <span className="text-sm font-medium text-gray-800">Edit Profile</span>
                </Link>
                <Link
                  to="/contact"
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Settings className="w-8 h-8 text-primary-600 mb-2" />
                  <span className="text-sm font-medium text-gray-800">Support</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
