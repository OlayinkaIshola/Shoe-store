import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  Camera,
  Save,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Calendar,
  Shield,
  Bell,
  Globe
} from 'lucide-react'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('personal')
  const [isEditing, setIsEditing] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Mock user data
  const [userData, setUserData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    gender: 'male',
    avatar: null,
    memberSince: '2024-01-15'
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    orderUpdates: true,
    newsletter: true,
    language: 'en',
    currency: 'USD',
    timezone: 'America/New_York'
  })

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target
    setUserData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePreferenceChange = (e) => {
    const { name, value, type, checked } = e.target
    setPreferences(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSavePersonalInfo = () => {
    // Simulate API call
    alert('Personal information updated successfully!')
    setIsEditing(false)
  }

  const handleChangePassword = () => {
    // Simulate API call
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!')
      return
    }
    alert('Password changed successfully!')
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleSavePreferences = () => {
    // Simulate API call
    alert('Preferences updated successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Profile Settings</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your personal information, security, and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {userData.firstName.charAt(0)}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{userData.firstName} {userData.lastName}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Member since {new Date(userData.memberSince).getFullYear()}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <User size={18} />
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-3 py-2 text-primary-600 bg-primary-50 rounded-lg font-medium"
                >
                  <Settings size={18} />
                  Profile Settings
                </Link>
                <Link
                  to="/orders"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Package size={18} />
                  Order History
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>
                <Link
                  to="/addresses"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MapPin size={18} />
                  Addresses
                </Link>
                <Link
                  to="/payment-methods"
                  className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <CreditCard size={18} />
                  Payment Methods
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  <button
                    onClick={() => setActiveTab('personal')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'personal'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Personal Information
                  </button>
                  <button
                    onClick={() => setActiveTab('security')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'security'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Security
                  </button>
                  <button
                    onClick={() => setActiveTab('preferences')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'preferences'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Preferences
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {/* Personal Information Tab */}
                {activeTab === 'personal' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Personal Information</h3>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="btn-outline"
                      >
                        {isEditing ? 'Cancel' : 'Edit'}
                      </button>
                    </div>

                    {/* Avatar Section */}
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                          {userData.firstName.charAt(0)}{userData.lastName.charAt(0)}
                        </div>
                        {isEditing && (
                          <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50">
                            <Camera size={16} className="text-gray-600" />
                          </button>
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800 dark:text-white">{userData.firstName} {userData.lastName}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{userData.email}</p>
                        {isEditing && (
                          <button className="text-sm text-primary-600 hover:text-primary-700 mt-1">
                            Change profile picture
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Personal Info Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={userData.firstName}
                          onChange={handlePersonalInfoChange}
                          disabled={!isEditing}
                          className="input-field disabled:bg-gray-50 disabled:text-gray-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={userData.lastName}
                          onChange={handlePersonalInfoChange}
                          disabled={!isEditing}
                          className="input-field disabled:bg-gray-50 disabled:text-gray-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="email"
                            name="email"
                            value={userData.email}
                            onChange={handlePersonalInfoChange}
                            disabled={!isEditing}
                            className="input-field pl-10 disabled:bg-gray-50 disabled:text-gray-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="tel"
                            name="phone"
                            value={userData.phone}
                            onChange={handlePersonalInfoChange}
                            disabled={!isEditing}
                            className="input-field pl-10 disabled:bg-gray-50 disabled:text-gray-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date of Birth
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="date"
                            name="dateOfBirth"
                            value={userData.dateOfBirth}
                            onChange={handlePersonalInfoChange}
                            disabled={!isEditing}
                            className="input-field pl-10 disabled:bg-gray-50 disabled:text-gray-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Gender
                        </label>
                        <select
                          name="gender"
                          value={userData.gender}
                          onChange={handlePersonalInfoChange}
                          disabled={!isEditing}
                          className="input-field disabled:bg-gray-50 disabled:text-gray-500"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex justify-end space-x-4">
                        <button
                          onClick={() => setIsEditing(false)}
                          className="btn-outline"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSavePersonalInfo}
                          className="btn-primary flex items-center gap-2"
                        >
                          <Save size={16} />
                          Save Changes
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
