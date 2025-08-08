import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Search,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Shield,
  HelpCircle,
  MessageCircle,
  X
} from 'lucide-react'

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [openItems, setOpenItems] = useState(new Set())
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Questions', icon: HelpCircle },
    { id: 'orders', name: 'Orders & Payment', icon: Package },
    { id: 'shipping', name: 'Shipping & Delivery', icon: Truck },
    { id: 'returns', name: 'Returns & Exchanges', icon: RotateCcw },
    { id: 'account', name: 'Account & Security', icon: Shield },
    { id: 'products', name: 'Products & Sizing', icon: CreditCard }
  ]

  const faqData = [
    {
      id: 1,
      category: 'orders',
      question: 'How do I place an order?',
      answer: 'To place an order, simply browse our products, select your desired items, choose size and color, add to cart, and proceed to checkout. You\'ll need to provide shipping information and payment details to complete your purchase.'
    },
    {
      id: 2,
      category: 'orders',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely through encrypted connections.'
    },
    {
      id: 3,
      category: 'orders',
      question: 'Can I modify or cancel my order?',
      answer: 'You can modify or cancel your order within 1 hour of placing it by contacting our customer service. After this time, orders are processed and cannot be changed. However, you can always return items if needed.'
    },
    {
      id: 4,
      category: 'shipping',
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-7 business days, expedited shipping takes 2-3 business days, and overnight shipping delivers the next business day. Free shipping is available on orders over $100.'
    },
    {
      id: 5,
      category: 'shipping',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 25 countries worldwide. International shipping times vary by location (7-21 business days). Additional customs fees may apply depending on your country\'s regulations.'
    },
    {
      id: 6,
      category: 'shipping',
      question: 'How can I track my order?',
      answer: 'Once your order ships, you\'ll receive a tracking number via email. You can track your package on our website or directly on the carrier\'s website. You can also check your order status in your account dashboard.'
    },
    {
      id: 7,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unworn items in original condition with tags attached. Returns are free for defective items, while customer returns may incur a small restocking fee.'
    },
    {
      id: 8,
      category: 'returns',
      question: 'How do I return an item?',
      answer: 'To return an item, log into your account, go to order history, select the item to return, print the prepaid return label, and ship it back to us. Refunds are processed within 5-7 business days after we receive the item.'
    },
    {
      id: 9,
      category: 'returns',
      question: 'Can I exchange an item for a different size?',
      answer: 'Yes! We offer free size exchanges within 30 days. Simply return the original item and place a new order for the correct size, or contact customer service for assistance with the exchange process.'
    },
    {
      id: 10,
      category: 'products',
      question: 'How do I find the right shoe size?',
      answer: 'Use our size guide available on each product page. Measure your foot length and width, then compare to our sizing chart. If you\'re between sizes, we recommend sizing up. Customer reviews often include sizing feedback too.'
    },
    {
      id: 11,
      category: 'products',
      question: 'Are your shoes true to size?',
      answer: 'Most of our shoes run true to size, but sizing can vary by brand and style. Check the product reviews and size guide for each item. Our customer service team can also provide specific sizing advice for any product.'
    },
    {
      id: 12,
      category: 'products',
      question: 'Do you offer wide or narrow width shoes?',
      answer: 'Yes, we carry shoes in various widths including narrow (B), medium (D), wide (2E), and extra wide (4E) for select styles. Width availability is shown on each product page.'
    },
    {
      id: 13,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click "Sign Up" in the top right corner, provide your email and create a password. You can also sign up during checkout. Having an account allows you to track orders, save favorites, and speed up future purchases.'
    },
    {
      id: 14,
      category: 'account',
      question: 'I forgot my password. How do I reset it?',
      answer: 'Click "Forgot Password" on the login page, enter your email address, and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      id: 15,
      category: 'account',
      question: 'Is my personal information secure?',
      answer: 'Yes, we use industry-standard SSL encryption to protect your personal and payment information. We never store credit card details on our servers and comply with all data protection regulations.'
    }
  ]

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    const matchesSearch = searchTerm === '' ||
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Find quick answers to common questions about our products, orders, shipping, and more.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for answers..."
              className="w-full pl-12 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600'
              }`}
            >
              <category.icon size={16} />
              {category.name}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div key={faq.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-lg"
                  >
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 pr-4">
                      {faq.question}
                    </h3>
                    {openItems.has(faq.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  {openItems.has(faq.id) && (
                    <div className="px-6 pb-4">
                      <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                No questions found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Try adjusting your search terms or browse different categories.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-8 text-white text-center">
          <MessageCircle className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="text-primary-100 mb-6">
            Our customer service team is here to help you with any questions not covered in our FAQ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-secondary">
              Contact Support
            </a>
            <button className="btn-outline border-white text-white hover:bg-white hover:text-primary-500">
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ
