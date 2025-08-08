import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, Shield } from 'lucide-react'

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                <Star className="mr-2" size={16} />
                Premium Quality Footwear
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Step Into
                <span className="text-primary-500 block">Style & Comfort</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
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
                  <h4 className="font-semibold text-gray-800">Free Shipping</h4>
                  <p className="text-sm text-gray-600">On orders over $100</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Shield className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Quality Guarantee</h4>
                  <p className="text-sm text-gray-600">Premium materials</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Star className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">5-Star Rated</h4>
                  <p className="text-sm text-gray-600">Customer satisfaction</p>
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
  )
}

export default HeroSection
