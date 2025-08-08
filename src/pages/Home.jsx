import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, Shield } from 'lucide-react'

const Home = () => {
  const handleAddToCart = (product) => {
    // Temporary - will implement Redux later
    alert(`${product.name} added to cart!`)
  }
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="container-custom py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="mr-2" size={16} />
                  Premium Quality Footwear
                </div>

                <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 leading-tight dark:text-white">
                  Step Into
                  <span className="text-primary-500 dark:text-primary-400 block">Style & Comfort</span>
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed dark:text-gray-300">
                  Discover our curated collection of premium shoes for every occasion.
                  From casual sneakers to elegant heels, find your perfect pair today.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="btn-primary inline-flex items-center justify-center group"
                >
                  Shop Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>

                <Link
                  to="/shop/sneakers"
                  className="btn-outline inline-flex items-center justify-center"
                >
                  View Sneakers
                </Link>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-500 p-2 rounded-lg">
                    <Truck className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Free Shipping</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-200">On orders over $100</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-primary-500 p-2 rounded-lg">
                    <Shield className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Quality Guarantee</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-200">Premium materials</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-primary-500 p-2 rounded-lg">
                    <Star className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">5-Star Rated</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-200">Customer satisfaction</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/images/BlueSneakers.jpg"
                  alt="Featured Shoes"
                  className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-secondary-400 rounded-full opacity-20 animate-bounce-gentle"></div>
              <div className="absolute bottom-10 left-10 w-16 h-16 bg-primary-400 rounded-full opacity-30 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 right-0 w-12 h-12 bg-danger-400 rounded-full opacity-25 animate-bounce-gentle" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4 dark:text-gray-100">
              Featured Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Discover our handpicked selection of premium footwear that combines style,
              comfort, and quality craftsmanship.
            </p>
          </div>

          {/* Simple Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { id: '1', name: 'Ash Sneakers', price: '$89.99', image: '/images/AshSneakers.jpg' },
              { id: '2', name: 'BNG Athletic Sneakers', price: '$129.99', image: '/images/BNG-sneakers.jpg' },
              { id: '3', name: 'Classic Black Flats', price: '$59.99', image: '/images/Black-flats.jpg' },
              { id: '4', name: 'Premium Black Leather', price: '$179.99', image: '/images/Black-leather-shoe.jpg' }
            ].map((product) => (
              <div key={product.id} className="card group">
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-square overflow-hidden bg-gray-100 rounded-t-lg dark:bg-gray-800">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-800 dark:text-white mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">{product.name}</h3>
                    <p className="text-lg font-bold text-primary-500">{product.price}</p>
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

          <div className="text-center">
            <Link to="/shop" className="btn-outline inline-flex items-center group">
              View All Products
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
