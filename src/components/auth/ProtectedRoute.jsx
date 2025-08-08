import { Navigate, useLocation } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  // For now, always allow access - will implement auth later
  const isAuthenticated = false
  const location = useLocation()

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
