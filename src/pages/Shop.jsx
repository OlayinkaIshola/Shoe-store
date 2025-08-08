import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Grid, List, Filter } from 'lucide-react'

const Shop = () => {
  const { category } = useParams()
  const [viewMode, setViewMode] = useState('grid')
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const handleAddToCart = (product) => {
    // Temporary - will implement Redux later
    alert(`${product.name} added to cart!`)
  }

  // Sample products for now
  const products = [
    { id: '1', name: 'Ash Sneakers', price: 89.99, image: '/images/AshSneakers.jpg', category: 'Sneakers' },
    { id: '2', name: 'BNG Athletic Sneakers', price: 129.99, image: '/images/BNG-sneakers.jpg', category: 'Sneakers' },
    { id: '3', name: 'Classic Black Flats', price: 59.99, image: '/images/Black-flats.jpg', category: 'Flats' },
    { id: '4', name: 'Premium Black Leather', price: 179.99, image: '/images/Black-leather-shoe.jpg', category: 'Dress Shoes' },
    { id: '5', name: 'Ocean Blue Flats', price: 54.99, image: '/images/Blue-flats.jpg', category: 'Flats' },
    { id: '6', name: 'Elegant Blue Heels', price: 94.99, image: '/images/Blue-heels.jpg', category: 'Heels' },
    { id: '7', name: 'Sky Blue Sneakers', price: 79.99, image: '/images/BlueSneakers.jpg', category: 'Sneakers' },
    { id: '8', name: 'Rich Brown Leather', price: 189.99, image: '/images/Brown-leather-shoe.jpg', category: 'Dress Shoes' },
    { id: '9', name: 'Cream Elegance Heels', price: 109.99, image: '/images/Cream-heels.jpg', category: 'Heels' },
    { id: '10', name: 'Golden Glamour Heels', price: 124.99, image: '/images/Gold-heels.jpg', category: 'Heels' },
    { id: '11', name: 'Emerald Green Heels', price: 99.99, image: '/images/Green-heels.jpg', category: 'Heels' },
    { id: '12', name: 'Urban Grey Sneakers', price: 84.99, image: '/images/GreySneakers.jpg', category: 'Sneakers' }
  ]

  // Filter products by category if specified
  const filteredProducts = category
    ? products.filter(product => product.category.toLowerCase() === category.toLowerCase())
    : products

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Shoes` : 'All Products'}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
              >
                <Filter size={20} />
                Filters
              </button>
            </div>

            {/* Filters Panel */}
            <div className={`lg:block ${isFiltersOpen ? 'block' : 'hidden'} bg-white lg:bg-transparent border lg:border-0 rounded-lg lg:rounded-none p-4 lg:p-0`}>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Filters</h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 dark:text-gray-100 mb-3">Category</h4>
                <div className="space-y-2">
                  {['All', 'Sneakers', 'Heels', 'Flats', 'Dress Shoes'].map(cat => (
                    <label key={cat} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        className="mr-2 text-primary-500 focus:ring-primary-500"
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 dark:text-gray-100 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {['Under $50', '$50 - $100', '$100 - $200', 'Over $200'].map(range => (
                    <label key={range} className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2 text-primary-500 focus:ring-primary-500"
                      />
                      {range}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort Options */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="text-gray-600 dark:text-gray-300">
                Showing {filteredProducts.length} products
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option>Newest First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Name: A to Z</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-primary-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-primary-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <div key={product.id} className="card group">
                  <Link to={`/product/${product.id}`}>
                    <div className="aspect-square overflow-hidden bg-gray-100 rounded-t-lg">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-800 dark:text-white mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">{product.name}</h3>
                      <p className="text-lg font-bold text-primary-500 mb-3">${product.price}</p>
                    </div>
                  </Link>
                  <div className="px-4 pb-4">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full btn-primary text-sm"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop
