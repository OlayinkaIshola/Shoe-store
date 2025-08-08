import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react'

const PromoBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 30,
    seconds: 45
  })

  const banners = [
    {
      id: 1,
      title: 'Summer Sale',
      subtitle: 'Up to 50% Off',
      description: 'Get amazing discounts on our summer collection',
      image: '/images/PinkSneakers.jpg',
      buttonText: 'Shop Sale',
      buttonLink: '/shop?sale=true',
      bgColor: 'from-pink-500 to-pink-600'
    },
    {
      id: 2,
      title: 'New Arrivals',
      subtitle: 'Fresh Styles',
      description: 'Discover the latest trends in footwear',
      image: '/images/OrangeSneaker.jpg',
      buttonText: 'View New',
      buttonLink: '/shop?new=true',
      bgColor: 'from-orange-500 to-orange-600'
    },
    {
      id: 3,
      title: 'Premium Collection',
      subtitle: 'Luxury Footwear',
      description: 'Experience premium quality and craftsmanship',
      image: '/images/brown-italian-shoe.jpg',
      buttonText: 'Explore Premium',
      buttonLink: '/shop?premium=true',
      bgColor: 'from-amber-600 to-amber-700'
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners.length])

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const currentBanner = banners[currentSlide]

  return (
    <section className="relative overflow-hidden">
      {/* Main Banner */}
      <div className={`relative h-96 lg:h-[500px] bg-gradient-to-br ${currentBanner.bgColor} transition-all duration-1000`}>
        <div className="container-custom h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full py-8">
            {/* Left Content */}
            <div className="text-white space-y-6 z-10 relative">
              <div className="space-y-2">
                <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
                  {currentBanner.title}
                </h2>
                <h3 className="text-2xl lg:text-3xl font-semibold text-white/90">
                  {currentBanner.subtitle}
                </h3>
                <p className="text-lg text-white/80 max-w-md">
                  {currentBanner.description}
                </p>
              </div>

              {/* Countdown Timer */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 inline-block">
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={20} />
                  <span className="font-medium">Limited Time Offer</span>
                </div>
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{timeLeft.days}</div>
                    <div className="text-xs opacity-80">Days</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{timeLeft.hours}</div>
                    <div className="text-xs opacity-80">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                    <div className="text-xs opacity-80">Min</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                    <div className="text-xs opacity-80">Sec</div>
                  </div>
                </div>
              </div>

              <Link
                to={currentBanner.buttonLink}
                className="inline-block bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                {currentBanner.buttonText}
              </Link>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src={currentBanner.image}
                  alt={currentBanner.title}
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-white/20 rounded-full animate-bounce-gentle"></div>
              <div className="absolute bottom-10 left-10 w-16 h-16 bg-white/30 rounded-full animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="bg-gray-800 text-white py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-2">10K+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-2">500+</div>
              <div className="text-gray-300">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-2">50+</div>
              <div className="text-gray-300">Brands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-2">24/7</div>
              <div className="text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
