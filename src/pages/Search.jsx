import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Search as SearchIcon,
  Filter,
  Grid,
  List,
  Star,
  Heart,
  ShoppingCart,
  SlidersHorizontal,
  X,
  ChevronDown
} from 'lucide-react'
// Mock products data for search
const products = [
  {
    id: '1',
    name: 'Golden Glamour Heels',
    brand: 'LuxeStyle',
    category: 'Heels',
    price: 124.99,
    originalPrice: 149.99,
    images: ['/images/Gold-heels.jpg'],
    rating: 4.5,
    reviewCount: 128,
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['Gold', 'Silver'],
    inStock: true,
    description: 'Elegant golden heels perfect for special occasions.'
  },
  {
    id: '2',
    name: 'Classic White Sneakers',
    brand: 'ComfortWalk',
    category: 'Sneakers',
    price: 79.99,
    images: ['/images/Sneakers.jpg'],
    rating: 4.2,
    reviewCount: 89,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['White', 'Black'],
    inStock: true,
    description: 'Comfortable white sneakers for everyday wear.'
  },
  {
    id: '3',
    name: 'Elegant Black Flats',
    brand: 'StyleComfort',
    category: 'Flats',
    price: 59.99,
    images: ['/images/Black-flats.jpg'],
    rating: 4.0,
    reviewCount: 67,
    sizes: ['6', '7', '8', '9'],
    colors: ['Black', 'Brown'],
    inStock: true,
    description: 'Sophisticated black flats for professional settings.'
  }
]

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [viewMode, setViewMode] = useState('grid')
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState('relevance')

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: '',
    priceRange: [0, 500],
    size: '',
    color: '',
    rating: 0,
    inStock: false
  })

  const [filteredProducts, setFilteredProducts] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // Extract unique values for filter options
  const categories = [...new Set(products.map(p => p.category))]
  const brands = [...new Set(products.map(p => p.brand))]
  const sizes = [...new Set(products.flatMap(p => p.sizes))]
  const colors = [...new Set(products.flatMap(p => p.colors))]

  useEffect(() => {
    performSearch()
  }, [searchQuery, filters, sortBy])

  const performSearch = () => {
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      let results = products

      // Text search
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        results = results.filter(product =>
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
        )
      }

      // Category filter
      if (filters.category) {
        results = results.filter(product =>
          product.category.toLowerCase() === filters.category.toLowerCase()
        )
      }

      // Brand filter
      if (filters.brand) {
        results = results.filter(product =>
          product.brand.toLowerCase() === filters.brand.toLowerCase()
        )
      }

      // Price range filter
      results = results.filter(product =>
        product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
      )

      // Size filter
      if (filters.size) {
        results = results.filter(product =>
          product.sizes.includes(filters.size)
        )
      }

      // Color filter
      if (filters.color) {
        results = results.filter(product =>
          product.colors.some(color => color.toLowerCase() === filters.color.toLowerCase())
        )
      }

      // Rating filter
      if (filters.rating > 0) {
        results = results.filter(product => product.rating >= filters.rating)
      }

      // In stock filter
      if (filters.inStock) {
        results = results.filter(product => product.inStock)
      }

      // Sorting
      switch (sortBy) {
        case 'price-low':
          results.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          results.sort((a, b) => b.price - a.price)
          break
        case 'rating':
          results.sort((a, b) => b.rating - a.rating)
          break
        case 'newest':
          results.sort((a, b) => new Date(b.createdAt || '2024-01-01') - new Date(a.createdAt || '2024-01-01'))
          break
        case 'name':
          results.sort((a, b) => a.name.localeCompare(b.name))
          break
        default: // relevance
          // Keep original order for relevance
          break
      }

      setFilteredProducts(results)
      setIsLoading(false)
    }, 300)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const newParams = new URLSearchParams(searchParams)
    if (searchQuery) {
      newParams.set('q', searchQuery)
    } else {
      newParams.delete('q')
    }
    setSearchParams(newParams)
  }

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      priceRange: [0, 500],
      size: '',
      color: '',
      rating: 0,
      inStock: false
    })
    setSearchQuery('')
    setSearchParams({})
  }

  const handleAddToCart = (product) => {
    alert(`${product.name} added to cart!`)
  }

  const handleToggleWishlist = (product) => {
    alert(`${product.name} added to wishlist!`)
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Search Products'}
          </h1>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="mb-6">
            <div className="relative max-w-2xl">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for shoes, brands, categories..."
                className="w-full pl-12 pr-32 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-24 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 btn-primary px-6 py-2"
              >
                Search
              </button>
            </div>
          </form>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-gray-600 dark:text-gray-300">
              {isLoading ? 'Searching...' : `${filteredProducts.length} products found`}
            </p>

            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="name">Name A-Z</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>

              {/* Filters Toggle */}
              <button
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                className="btn-outline flex items-center gap-2"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${isFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full input-field"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Brand Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand
                  </label>
                  <select
                    value={filters.brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                    className="w-full input-field"
                  >
                    <option value="">All Brands</option>
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={filters.priceRange[0]}
                      onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                      placeholder="Min"
                      className="w-full input-field"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 500])}
                      placeholder="Max"
                      className="w-full input-field"
                    />
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size
                  </label>
                  <select
                    value={filters.size}
                    onChange={(e) => handleFilterChange('size', e.target.value)}
                    className="w-full input-field"
                  >
                    <option value="">All Sizes</option>
                    {sizes.sort((a, b) => parseFloat(a) - parseFloat(b)).map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>

                {/* Color Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                  </label>
                  <select
                    value={filters.color}
                    onChange={(e) => handleFilterChange('color', e.target.value)}
                    className="w-full input-field"
                  >
                    <option value="">All Colors</option>
                    {colors.map(color => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Rating
                  </label>
                  <select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', parseFloat(e.target.value))}
                    className="w-full input-field"
                  >
                    <option value={0}>All Ratings</option>
                    <option value={4}>4+ Stars</option>
                    <option value={3}>3+ Stars</option>
                    <option value={2}>2+ Stars</option>
                    <option value={1}>1+ Stars</option>
                  </select>
                </div>

                {/* In Stock Filter */}
                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.inStock}
                      onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm p-4 animate-pulse">
                    <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden group">
                    {viewMode === 'grid' ? (
                      // Grid View
                      <>
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <button
                            onClick={() => handleToggleWishlist(product)}
                            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition-colors"
                          >
                            <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                          </button>
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <span className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <Link to={`/product/${product.id}`}>
                            <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-1 line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-gray-600 mb-2">{product.brand}</p>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              {renderStars(product.rating)}
                            </div>
                            <span className="text-xs text-gray-500">({product.reviewCount})</span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-lg font-bold text-gray-800 dark:text-gray-100">${product.price}</span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                            )}
                          </div>

                          {/* Actions */}
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={!product.inStock}
                            className="w-full btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ShoppingCart size={16} className="mr-1" />
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                          </button>
                        </div>
                      </>
                    ) : (
                      // List View
                      <div className="flex gap-4 p-4">
                        <div className="relative w-24 h-24 flex-shrink-0">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                              <span className="text-white text-xs font-medium">Out of Stock</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <Link to={`/product/${product.id}`}>
                              <h3 className="font-medium text-gray-800 mb-1 hover:text-primary-600">
                                {product.name}
                              </h3>
                            </Link>
                            <p className="text-sm text-gray-600 mb-2">{product.brand}</p>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                {renderStars(product.rating)}
                              </div>
                              <span className="text-xs text-gray-500">({product.reviewCount})</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-gray-800">${product.price}</span>
                              {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                              )}
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => handleAddToCart(product)}
                                disabled={!product.inStock}
                                className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <ShoppingCart size={16} className="mr-1" />
                                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                              </button>
                              <button
                                onClick={() => handleToggleWishlist(product)}
                                className="btn-outline p-2"
                              >
                                <Heart size={16} />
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
              <div className="text-center py-12">
                <SearchIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery
                    ? `No products match your search for "${searchQuery}". Try adjusting your filters or search terms.`
                    : 'Try searching for shoes, brands, or categories.'
                  }
                </p>
                <button
                  onClick={clearFilters}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Search
