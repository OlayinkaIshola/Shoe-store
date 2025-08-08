import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
import { addToCart } from '../../store/slices/cartSlice'
import { toggleWishlist } from '../../store/slices/wishlistSlice'
import toast from 'react-hot-toast'

const ProductCard = ({ product, className = '' }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [isHovered, setIsHovered] = useState(false)
  
  const dispatch = useDispatch()
  const { items: wishlistItems } = useSelector((state) => state.wishlist)
  
  const isInWishlist = wishlistItems.some(item => item.id === product.id)
  
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    dispatch(addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1
    }))
    
    toast.success(`${product.name} added to cart!`)
  }
  
  const handleToggleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    dispatch(toggleWishlist(product))
    
    if (isInWishlist) {
      toast.success('Removed from wishlist')
    } else {
      toast.success('Added to wishlist')
    }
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
    <div 
      className={`card group relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-primary-500 text-white text-xs font-medium px-2 py-1 rounded">
                New
              </span>
            )}
            {product.originalPrice > product.price && (
              <span className="bg-danger-500 text-white text-xs font-medium px-2 py-1 rounded">
                Sale
              </span>
            )}
          </div>
          
          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
              isInWishlist 
                ? 'bg-danger-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-danger-500 hover:text-white'
            }`}
          >
            <Heart size={16} className={isInWishlist ? 'fill-current' : ''} />
          </button>
          
          {/* Quick Actions - Show on Hover */}
          <div className={`absolute inset-x-3 bottom-3 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <Link
                to={`/product/${product.id}`}
                className="bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white p-2 rounded-lg transition-colors duration-200"
              >
                <Eye size={16} />
              </Link>
            </div>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-medium text-gray-800 dark:text-white mb-1 line-clamp-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {product.description}
          </p>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviewCount})
            </span>
          </div>
          
          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-gray-800 dark:text-white">
              ${product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          {/* Size Selection */}
          <div className="mb-3">
            <label className="text-xs text-gray-600 mb-1 block">Size:</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {product.sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
          
          {/* Color Selection */}
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Color:</label>
            <div className="flex gap-1">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedColor(color)
                  }}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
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
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
