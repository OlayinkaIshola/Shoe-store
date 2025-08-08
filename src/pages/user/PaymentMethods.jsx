import { useState } from 'react'
import { 
  CreditCard, 
  Plus, 
  Edit, 
  Trash2, 
  Star,
  Check,
  Shield
} from 'lucide-react'

const PaymentMethods = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'visa',
      isDefault: true,
      cardNumber: '**** **** **** 1234',
      cardHolder: 'John Doe',
      expiryDate: '12/25',
      brand: 'Visa'
    },
    {
      id: 2,
      type: 'mastercard',
      isDefault: false,
      cardNumber: '**** **** **** 5678',
      cardHolder: 'John Doe',
      expiryDate: '08/26',
      brand: 'Mastercard'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingMethod, setEditingMethod] = useState(null)

  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://via.placeholder.com/100x100/3B82F6/FFFFFF?text=JD',
    memberSince: '2023-01-15'
  }

  const handleSetDefault = (methodId) => {
    setPaymentMethods(paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === methodId
    })))
  }

  const handleDeleteMethod = (methodId) => {
    if (window.confirm('Are you sure you want to delete this payment method?')) {
      setPaymentMethods(paymentMethods.filter(method => method.id !== methodId))
    }
  }

  const getCardIcon = (type) => {
    const iconClass = "w-8 h-8"
    switch (type) {
      case 'visa':
        return <div className={`${iconClass} bg-blue-600 rounded text-white flex items-center justify-center text-xs font-bold`}>VISA</div>
      case 'mastercard':
        return <div className={`${iconClass} bg-red-600 rounded text-white flex items-center justify-center text-xs font-bold`}>MC</div>
      case 'amex':
        return <div className={`${iconClass} bg-green-600 rounded text-white flex items-center justify-center text-xs font-bold`}>AMEX</div>
      default:
        return <CreditCard className={iconClass} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Payment Methods</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your saved payment methods for faster checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Member since {new Date(user.memberSince).getFullYear()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Saved Cards</span>
                  <span className="text-lg font-bold text-primary-500">{paymentMethods.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Default Card</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {paymentMethods.find(method => method.isDefault)?.brand || 'None'}
                  </span>
                </div>
              </div>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h4 className="font-medium text-blue-800 dark:text-blue-200">Secure & Encrypted</h4>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Your payment information is encrypted and stored securely.
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Add Payment Method Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={20} />
                Add New Card
              </button>
            </div>

            {/* Payment Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paymentMethods.map((method) => (
                <div key={method.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 relative">
                  {/* Default Badge */}
                  {method.isDefault && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium px-2 py-1 rounded-full">
                        <Star size={12} />
                        Default
                      </span>
                    </div>
                  )}

                  {/* Card Header */}
                  <div className="flex items-center gap-3 mb-4">
                    {getCardIcon(method.type)}
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">{method.brand}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{method.cardHolder}</p>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 mb-4">
                    <p className="text-lg font-mono text-gray-700 dark:text-gray-200">{method.cardNumber}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Expires {method.expiryDate}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingMethod(method)}
                        className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteMethod(method.id)}
                        className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {!method.isDefault && (
                      <button
                        onClick={() => handleSetDefault(method.id)}
                        className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 flex items-center gap-1"
                      >
                        <Check size={14} />
                        Set as Default
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {paymentMethods.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center">
                <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No payment methods found</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Add your first payment method for faster and more secure checkout.
                </p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="btn-primary"
                >
                  Add Your First Card
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentMethods
