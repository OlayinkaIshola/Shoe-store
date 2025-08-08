import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const CategoriesSection = () => {
  const categories = [
    {
      id: 'men',
      name: 'Men\'s Shoes',
      description: 'Stylish and comfortable footwear for men',
      image: '/images/Black-leather-shoe.jpg',
      link: '/shop/men',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'women',
      name: 'Women\'s Shoes',
      description: 'Elegant and fashionable shoes for women',
      image: '/images/Blue-heels.jpg',
      link: '/shop/women',
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 'sneakers',
      name: 'Sneakers',
      description: 'Casual and athletic footwear for everyone',
      image: '/images/BNG-sneakers.jpg',
      link: '/shop/sneakers',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'heels',
      name: 'High Heels',
      description: 'Sophisticated heels for special occasions',
      image: '/images/Gold-heels.jpg',
      link: '/shop/heels',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'flats',
      name: 'Flats',
      description: 'Comfortable flat shoes for everyday wear',
      image: '/images/Black-flats.jpg',
      link: '/shop/flats',
      color: 'from-gray-500 to-gray-600'
    },
    {
      id: 'boots',
      name: 'Boots',
      description: 'Durable and stylish boots for all seasons',
      image: '/images/Brown-leather-shoe.jpg',
      link: '/shop/boots',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find the perfect shoes for every occasion and style preference
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Background Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80 group-hover:opacity-70 transition-opacity duration-300`}></div>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-white/90 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    Shop Now
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          ))}
        </div>

        {/* Special Offers Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Special Offers & New Arrivals
          </h3>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Be the first to know about our latest collections and exclusive deals. 
            Sign up for our newsletter and get 10% off your first order!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary-500 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection
