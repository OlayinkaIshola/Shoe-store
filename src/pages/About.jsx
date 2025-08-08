import {
  Heart,
  Award,
  Users,
  Globe,
  Truck,
  Shield,
  Star,
  CheckCircle,
  Target,
  Zap
} from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '50,000+' },
    { icon: Award, label: 'Years of Excellence', value: '15+' },
    { icon: Globe, label: 'Countries Served', value: '25+' },
    { icon: Star, label: 'Average Rating', value: '4.8/5' }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make is centered around providing the best experience for our customers.'
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We partner with premium brands and ensure every product meets our high standards.'
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'Your data and transactions are protected with industry-leading security measures.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We continuously evolve our platform to provide cutting-edge shopping experiences.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container-custom py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">About ShoeStore</h1>
            <p className="text-xl text-primary-100 mb-8">
              We're passionate about helping you find the perfect shoes for every step of your journey.
              Since 2009, we've been curating the finest collection of footwear from around the world.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-primary-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-20 bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  ShoeStore began as a small family business with a simple mission: to provide
                  high-quality, comfortable, and stylish footwear for everyone. What started
                  in a small storefront has grown into a global online destination for shoe lovers.
                </p>
                <p>
                  We believe that the right pair of shoes can transform not just your outfit,
                  but your entire day. That's why we carefully curate our collection, working
                  directly with trusted manufacturers and emerging designers to bring you the
                  latest trends and timeless classics.
                </p>
                <p>
                  Today, we're proud to serve customers in over 25 countries, but we haven't
                  forgotten our roots. Every order is still handled with the same personal
                  care and attention to detail that our founders believed in from day one.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/Gold-heels.jpg"
                alt="Our Story"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-6 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values Section */}
      <div className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Our Values</h2>
            <p className="text-gray-600 dark:text-gray-200 max-w-2xl mx-auto">
              These core values guide everything we do, from product selection to customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-200">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-20 bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">Why Choose ShoeStore?</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We're committed to providing an exceptional shopping experience from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Free Shipping</h3>
              <p className="text-gray-600">
                Free shipping on all orders over $100. Fast and reliable delivery to your doorstep.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Secure Shopping</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Your personal and payment information is protected with bank-level security.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Easy Returns</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Not satisfied? Return any item within 30 days for a full refund, no questions asked.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-primary-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Shoes?</h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have found their perfect fit with ShoeStore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/shop" className="btn-secondary">
              Shop Now
            </a>
            <a href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-500">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
