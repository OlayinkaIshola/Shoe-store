import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  Eye,
  Download,
  RefreshCw,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Filter,
  Calendar
} from 'lucide-react'

const OrderHistory = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    memberSince: '2024-01-15'
  }

  // Mock orders data
  const orders = [
    {
      id: '1001',
      date: '2024-02-15',
      status: 'delivered',
      total: 129.99,
      items: [
        {
          id: '1',
          name: 'BNG Athletic Sneakers',
          image: '/images/BNG-sneakers.jpg',
          price: 129.99,
          quantity: 1,
          size: '10',
          color: 'Multi-color'
        }
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-02-18'
    },
    {
      id: '1002',
      date: '2024-02-10',
      status: 'shipped',
      total: 89.99,
      items: [
        {
          id: '2',
          name: 'Ash Sneakers',
          image: '/images/AshSneakers.jpg',
          price: 89.99,
          quantity: 1,
          size: '9',
          color: 'Ash Gray'
        }
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-02-16'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-600" />
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return <Package className="w-5 h-5 text-gray-600 dark:text-gray-400" />
    }
  }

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
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleReorder = (order) => {
    alert(`Reordering items from order #${order.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Order History</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your orders and view your purchase history.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {user.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Member since {new Date(user.memberSince).getFullYear()}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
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
                  className="flex items-center gap-3 px-3 py-2 text-primary-600 bg-primary-50 rounded-lg font-medium"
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
          <div className="lg:col-span-3">
            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      placeholder="Search orders..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                {/* Status Filter */}
                <div className="lg:w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="input-field"
                  >
                    <option value="all">All Status</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Orders List */}
            <div className="space-y-6">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    {/* Order Header */}
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {getStatusIcon(order.status)}
                          <div>
                            <h3 className="font-semibold text-gray-800 dark:text-white">Order #{order.id}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              Placed on {new Date(order.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                          <span className="font-semibold text-gray-800 dark:text-white">${order.total}</span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-6">
                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800 dark:text-white">{item.name}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300">
                                Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-800 dark:text-white">${item.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Actions */}
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mt-6 pt-6 border-t border-gray-200">
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          {order.trackingNumber && (
                            <p>Tracking: <span className="font-medium">{order.trackingNumber}</span></p>
                          )}
                          {order.estimatedDelivery && (
                            <p>Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                          )}
                        </div>

                        <div className="flex gap-3">
                          <Link
                            to={`/orders/${order.id}`}
                            className="btn-outline flex items-center gap-2"
                          >
                            <Eye size={16} />
                            View Details
                          </Link>
                          {order.status === 'delivered' && (
                            <button
                              onClick={() => handleReorder(order)}
                              className="btn-outline flex items-center gap-2"
                            >
                              <RefreshCw size={16} />
                              Reorder
                            </button>
                          )}
                          <button className="btn-outline flex items-center gap-2">
                            <Download size={16} />
                            Invoice
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No orders found</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {searchTerm || statusFilter !== 'all'
                      ? 'Try adjusting your filters to see more results.'
                      : 'You haven\'t placed any orders yet.'}
                  </p>
                  <Link to="/shop" className="btn-primary">
                    Start Shopping
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderHistory
