import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  ShoppingCart,
  Trash2,
  Star,
  Eye,
  Grid,
  List,
  Search,
  Filter
} from 'lucide-react'

const Wishlist = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    memberSince: '2024-01-15'
  }

  // Mock wishlist data
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: '1',
      name: 'Golden Glamour Heels',
      price: 124.99,
      originalPrice: 149.99,
      image: '/images/Gold-heels.jpg',
      category: 'Heels',
      brand: 'GlamourWalk',
      rating: 4.5,
      reviewCount: 89,
      inStock: true,
      sizes: ['6', '7', '8', '9', '10'],
      colors: ['Gold'],
      addedDate: '2024-02-10'
    },
    {
      id: '2',
      name: 'Emerald Green Heels',
      price: 99.99,
      originalPrice: 119.99,
      image: '/images/Green-heels.jpg',
      category: 'Heels',
      brand: 'ColorPop',
      rating: 4.3,
      reviewCount: 67,
      inStock: true,
      sizes: ['5', '6', '7', '8', '9'],
      colors: ['Green'],
      addedDate: '2024-02-08'
    },
    {
      id: '3',
      name: 'Silver Evening Heels',
      price: 114.99,
      originalPrice: 144.99,
      image: '/images/Silver-heels.jpg',
      category: 'Heels',
      brand: 'EveningGlam',
      rating: 4.5,
      reviewCount: 103,
      inStock: true,
      sizes: ['5', '6', '7', '8', '9', '10'],
      colors: ['Silver'],
      addedDate: '2024-02-05'
    }
  ])

  const filteredItems = wishlistItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || item.category.toLowerCase() === categoryFilter.toLowerCase()

    return matchesSearch && matchesCategory
  })

  const handleRemoveFromWishlist = (itemId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== itemId))
    alert('Item removed from wishlist')
  }

  const handleAddToCart = (item) => {
    alert(`${item.name} added to cart!`)
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={14} className="fill-secondary-400 text-secondary-400" />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" size={14} className="fill-secondary-400 text-secondary-400 opacity-50" />
      )
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={14} className="text-gray-300" />
      )
    }

    return stars
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">My Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Save your favorite items and add them to cart when ready.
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
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Package size={18} />
                  Order History
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 px-3 py-2 text-primary-600 bg-primary-50 rounded-lg font-medium"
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
            {/* Filters and Controls */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  {/* Search */}
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search wishlist..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="sm:w-48">
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="input-field"
                    >
                      <option value="all">All Categories</option>
                      <option value="sneakers">Sneakers</option>
                      <option value="heels">Heels</option>
                      <option value="flats">Flats</option>
                      <option value="boots">Boots</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
                  </span>

                  {/* View Mode Toggle */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-primary-500 text-white'
                          : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                      }`}
                    >
                      <Grid size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 transition-colors ${
                        viewMode === 'list'
                          ? 'bg-primary-500 text-white'
                          : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                      }`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Wishlist Items */}
            {filteredItems.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filteredItems.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden group">
                    {viewMode === 'grid' ? (
                      // Grid View
                      <>
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <button
                            onClick={() => handleRemoveFromWishlist(item.id)}
                            className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-700 rounded-full shadow-lg hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                          >
                            <Heart className="w-4 h-4 text-red-500 fill-current" />
                          </button>
                          {!item.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <span className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-3 py-1 rounded-full text-sm font-medium">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-medium text-gray-800 dark:text-white mb-1 line-clamp-2">{item.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{item.brand}</p>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              {renderStars(item.rating)}
                            </div>
                            <span className="text-xs text-gray-500">({item.reviewCount})</span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-lg font-bold text-gray-800 dark:text-white">${item.price}</span>
                            {item.originalPrice > item.price && (
                              <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAddToCart(item)}
                              disabled={!item.inStock}
                              className="flex-1 btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <ShoppingCart size={16} className="mr-1" />
                              Add to Cart
                            </button>
                            <Link
                              to={`/product/${item.id}`}
                              className="btn-outline p-2"
                            >
                              <Eye size={16} />
                            </Link>
                          </div>
                        </div>
                      </>
                    ) : (
                      // List View
                      <div className="flex gap-4 p-4">
                        <div className="relative w-24 h-24 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                          {!item.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                              <span className="text-white text-xs font-medium">Out of Stock</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-medium text-gray-800 dark:text-white mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{item.brand}</p>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                {renderStars(item.rating)}
                              </div>
                              <span className="text-xs text-gray-500">({item.reviewCount})</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-gray-800 dark:text-white">${item.price}</span>
                              {item.originalPrice > item.price && (
                                <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                              )}
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => handleAddToCart(item)}
                                disabled={!item.inStock}
                                className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <ShoppingCart size={16} className="mr-1" />
                                Add to Cart
                              </button>
                              <Link
                                to={`/product/${item.id}`}
                                className="btn-outline p-2"
                              >
                                <Eye size={16} />
                              </Link>
                              <button
                                onClick={() => handleRemoveFromWishlist(item.id)}
                                className="btn-outline p-2 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center">
                <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {searchTerm || categoryFilter !== 'all' ? 'No items found' : 'Your wishlist is empty'}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {searchTerm || categoryFilter !== 'all'
                    ? 'Try adjusting your search or filters to find what you\'re looking for.'
                    : 'Save items you love to your wishlist and shop them later.'}
                </p>
                <Link to="/shop" className="btn-primary">
                  Browse Products
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Wishlist
