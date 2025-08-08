import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductReviews from '../components/product/ProductReviews'
import {
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  Truck,
  RotateCcw,
  Shield,
  Share2
} from 'lucide-react'

const ProductDetails = () => {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [isLoading, setIsLoading] = useState(true)

  // Sample product data - in real app this would come from API
  const sampleProducts = [
    {
      id: '1',
      name: 'Ash Sneakers',
      description: 'Comfortable ash-colored sneakers perfect for casual wear and light exercise. These premium sneakers feature breathable mesh upper, cushioned sole, and lightweight design that makes them perfect for all-day wear.',
      price: 89.99,
      originalPrice: 109.99,
      category: 'Sneakers',
      gender: 'Unisex',
      brand: 'SportStyle',
      images: ['/images/AshSneakers.jpg', '/images/BlueSneakers.jpg', '/images/GreySneakers.jpg'],
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['Ash Gray', 'Blue', 'Grey'],
      inStock: true,
      stockCount: 25,
      rating: 4.3,
      reviewCount: 127,
      features: ['Breathable mesh upper', 'Cushioned sole', 'Lightweight design', 'Non-slip outsole'],
      specifications: {
        'Material': 'Synthetic mesh and rubber',
        'Sole Type': 'Rubber',
        'Closure': 'Lace-up',
        'Heel Height': 'Flat',
        'Weight': '280g (per shoe)',
        'Care Instructions': 'Wipe clean with damp cloth'
      },
      reviews: [
        {
          id: 1,
          user: 'John D.',
          rating: 5,
          comment: 'Amazing comfort and style! Perfect for daily wear.',
          date: '2024-01-15'
        },
        {
          id: 2,
          user: 'Sarah M.',
          rating: 4,
          comment: 'Great quality sneakers. Very comfortable for walking.',
          date: '2024-01-10'
        }
      ]
    },
    {
      id: '2',
      name: 'BNG Athletic Sneakers',
      description: 'High-performance athletic sneakers designed for serious runners and fitness enthusiasts. Features advanced cushioning technology and moisture-wicking materials.',
      price: 129.99,
      originalPrice: 149.99,
      category: 'Sneakers',
      gender: 'Unisex',
      brand: 'BNG Sports',
      images: ['/images/BNG-sneakers.jpg'],
      sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
      colors: ['Multi-color'],
      inStock: true,
      stockCount: 18,
      rating: 4.7,
      reviewCount: 203,
      features: ['Advanced cushioning', 'Moisture-wicking', 'Durable outsole', 'Arch support'],
      specifications: {
        'Material': 'Synthetic leather and mesh',
        'Sole Type': 'EVA foam with rubber outsole',
        'Closure': 'Lace-up',
        'Heel Height': 'Low',
        'Weight': '320g (per shoe)',
        'Care Instructions': 'Machine washable (cold water)'
      },
      reviews: [
        {
          id: 1,
          user: 'Mike R.',
          rating: 5,
          comment: 'Best running shoes I\'ve ever owned!',
          date: '2024-02-01'
        }
      ]
    }
  ]

  useEffect(() => {
    // Simulate API call
    setIsLoading(true)
    setTimeout(() => {
      const foundProduct = sampleProducts.find(p => p.id === id) || sampleProducts[0]
      setProduct(foundProduct)
      setSelectedSize(foundProduct.sizes[0])
      setSelectedColor(foundProduct.colors[0])
      setIsLoading(false)
    }, 500)
  }, [id])

  const isInWishlist = false // Temporary

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }

    alert(`${product.name} added to cart!`)
  }

  const handleToggleWishlist = () => {
    alert('Added to wishlist!')
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    )
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={16} className="fill-secondary-400 text-secondary-400" />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" size={16} className="fill-secondary-400 text-secondary-400 opacity-50" />
      )
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={16} className="text-gray-300" />
      )
    }

    return stars
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-200 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <Link to="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-primary-500">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary-500">Shop</Link>
          <span>/</span>
          <Link to={`/shop/${product.category.toLowerCase()}`} className="hover:text-primary-500">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-gray-800">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Sale Badge */}
              {product.originalPrice > product.price && (
                <div className="absolute top-4 left-4 bg-danger-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Sale
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex
                        ? 'border-primary-500'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-primary-500 font-medium">{product.brand}</span>
                <button
                  onClick={handleToggleWishlist}
                  className={`p-2 rounded-full transition-colors ${
                    isInWishlist
                      ? 'bg-danger-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-danger-500 hover:text-white'
                  }`}
                >
                  <Heart size={20} className={isInWishlist ? 'fill-current' : ''} />
                </button>
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-800">
                  ${product.price}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.originalPrice > product.price && (
                  <span className="bg-danger-500 text-white px-2 py-1 rounded text-sm font-medium">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Key Features</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 border rounded-lg text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-primary-500 bg-primary-500 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-primary-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Color: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? 'border-primary-500 scale-110'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{
                      backgroundColor: color.toLowerCase().includes('black') ? '#000' :
                                     color.toLowerCase().includes('white') ? '#fff' :
                                     color.toLowerCase().includes('blue') ? '#3b82f6' :
                                     color.toLowerCase().includes('red') ? '#ef4444' :
                                     color.toLowerCase().includes('green') ? '#10b981' :
                                     color.toLowerCase().includes('yellow') ? '#facc15' :
                                     color.toLowerCase().includes('brown') ? '#a16207' :
                                     color.toLowerCase().includes('gray') || color.toLowerCase().includes('grey') ? '#6b7280' :
                                     color.toLowerCase().includes('gold') ? '#facc15' :
                                     color.toLowerCase().includes('cream') ? '#fef3c7' :
                                     '#6b7280'
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={quantity >= 10}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stockCount} items in stock
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full btn-primary flex items-center justify-center gap-2 py-3"
              >
                <ShoppingCart size={20} />
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </button>

              <div className="flex gap-3">
                <button className="flex-1 btn-outline flex items-center justify-center gap-2">
                  <Share2 size={18} />
                  Share
                </button>
                <Link to="/shop" className="flex-1 btn-secondary text-center">
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Truck className="text-primary-500" size={20} />
                  <div>
                    <p className="font-medium text-sm">Free Shipping</p>
                    <p className="text-xs text-gray-600">On orders over $100</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="text-primary-500" size={20} />
                  <div>
                    <p className="font-medium text-sm">Easy Returns</p>
                    <p className="text-xs text-gray-600">30-day return policy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-primary-500" size={20} />
                  <div>
                    <p className="font-medium text-sm">Secure Payment</p>
                    <p className="text-xs text-gray-600">SSL encrypted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Reviews Section */}
        <div className="mt-16">
          <ProductReviews productId={product?.id} />
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
