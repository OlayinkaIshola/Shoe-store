import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
import { addToCart } from '../../store/slices/cartSlice'
import { toggleWishlist } from '../../store/slices/wishlistSlice'
import toast from 'react-hot-toast'

const ProductListItem = ({ product, className = '' }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  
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
    <div className={`card group ${className}`}>
      <Link to={`/product/${product.id}`} className="block">
        <div className="flex flex-col sm:flex-row gap-4 p-4">
          {/* Product Image */}
          <div className="relative w-full sm:w-48 aspect-square sm:aspect-auto sm:h-48 overflow-hidden bg-gray-100 rounded-lg flex-shrink-0">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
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
              className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${
                isInWishlist 
                  ? 'bg-danger-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-danger-500 hover:text-white'
              }`}
            >
              <Heart size={16} className={isInWishlist ? 'fill-current' : ''} />
            </button>
          </div>
          
          {/* Product Info */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800 mb-1 group-hover:text-primary-500 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {product.brand}
                  </p>
                </div>
                
                {/* Price */}
                <div className="flex items-center gap-2 mb-2 lg:mb-0">
                  <span className="text-xl font-bold text-gray-800">
                    ${product.price}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              
              <p className="text-gray-600 mb-3 line-clamp-2">
                {product.description}
              </p>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-500">
                  ({product.reviewCount} reviews)
                </span>
              </div>
              
              {/* Features */}
              <div className="flex flex-wrap gap-1 mb-4">
                {product.features.slice(0, 3).map((feature, index) => (
                  <span 
                    key={index}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Size and Color Selection */}
              <div className="flex gap-3 flex-1">
                <div className="flex-1">
                  <label className="text-xs text-gray-600 mb-1 block">Size:</label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  >
                    {product.sizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
                
                <div className="flex-1">
                  <label className="text-xs text-gray-600 mb-1 block">Color:</label>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  >
                    {product.colors.map(color => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 sm:flex-none bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  <Eye size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductListItem
