import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login } from '../../store/slices/authSlice'
import { CheckCircle, ArrowRight } from 'lucide-react'

const FacebookDemo = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    // Simulate Facebook OAuth flow
    const timer = setTimeout(() => {
      // Mock Facebook user data
      const facebookUser = {
        id: 'facebook_789012',
        firstName: 'Michael',
        lastName: 'Johnson',
        email: 'michael.johnson@facebook.com',
        avatar: 'https://via.placeholder.com/100x100/1877F2/FFFFFF?text=MJ',
        provider: 'facebook',
        isVerified: true
      }

      dispatch(login(facebookUser))
      navigate('/dashboard')
    }, 3000)

    return () => clearTimeout(timer)
  }, [dispatch, navigate])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        {/* Facebook Logo */}
        <div className="w-16 h-16 mx-auto mb-6 bg-blue-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Connecting with Facebook
        </h1>
        
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Please wait while we securely connect your Facebook account...
        </p>

        {/* Loading Animation */}
        <div className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>

        {/* Demo Steps */}
        <div className="space-y-3 text-left">
          <div className="flex items-center gap-3 text-sm">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-gray-600 dark:text-gray-300">Verifying Facebook account...</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-4 h-4 border-2 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
            <span className="text-gray-600 dark:text-gray-300">Retrieving profile information...</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
            <span className="text-gray-400">Creating your account...</span>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Demo Mode:</strong> This is a demonstration of Facebook OAuth integration. 
            In a real application, this would connect to Facebook's authentication servers.
          </p>
        </div>
      </div>
    </div>
  )
}

export default FacebookDemo
