import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-white dark:bg-gray-950">
      {/* Newsletter Section */}
      <div className="bg-primary-500 py-12">
        <div className="container-custom">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about new arrivals, 
              exclusive deals, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-primary-500 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <Link to="/" className="text-2xl font-bold mb-4 block">
                <span className="text-primary-400">Shoe</span>Store
              </Link>
              <p className="text-gray-300 mb-4">
                Your premier destination for quality footwear. We offer the latest styles 
                and timeless classics for every occasion.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/shop" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link to="/shop/men" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Men's Shoes
                  </Link>
                </li>
                <li>
                  <Link to="/shop/women" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Women's Shoes
                  </Link>
                </li>
                <li>
                  <Link to="/shop/kids" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Kids' Shoes
                  </Link>
                </li>
                <li>
                  <Link to="/shop/sneakers" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Sneakers
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-300 hover:text-primary-400 transition-colors">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-gray-300 hover:text-primary-400 transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Size Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin size={16} className="text-primary-400 mr-3" />
                  <span className="text-gray-300">
                    123 Shoe Street, Fashion District, NY 10001
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone size={16} className="text-primary-400 mr-3" />
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail size={16} className="text-primary-400 mr-3" />
                  <span className="text-gray-300">info@shoestore.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="border-t border-gray-700 py-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center">
              <Truck className="text-primary-400 mr-3" size={24} />
              <div>
                <h5 className="font-medium">Free Shipping</h5>
                <p className="text-gray-400 text-sm">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center">
              <RotateCcw className="text-primary-400 mr-3" size={24} />
              <div>
                <h5 className="font-medium">Easy Returns</h5>
                <p className="text-gray-400 text-sm">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center">
              <Shield className="text-primary-400 mr-3" size={24} />
              <div>
                <h5 className="font-medium">Secure Payment</h5>
                <p className="text-gray-400 text-sm">SSL encrypted checkout</p>
              </div>
            </div>
            <div className="flex items-center">
              <CreditCard className="text-primary-400 mr-3" size={24} />
              <div>
                <h5 className="font-medium">Multiple Payment</h5>
                <p className="text-gray-400 text-sm">Various payment options</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} ShoeStore. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">We accept:</span>
              <div className="flex space-x-2">
                <div className="bg-white dark:bg-gray-700 rounded px-2 py-1">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-100">VISA</span>
                </div>
                <div className="bg-white dark:bg-gray-700 rounded px-2 py-1">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-100">MC</span>
                </div>
                <div className="bg-white dark:bg-gray-700 rounded px-2 py-1">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-100">AMEX</span>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-xs font-bold text-gray-800">PAYPAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
