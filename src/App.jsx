import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ErrorBoundary from './components/ui/ErrorBoundary'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Search from './pages/Search'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import GoogleDemo from './pages/demo/GoogleDemo'
import FacebookDemo from './pages/demo/FacebookDemo'
import AdminDashboard from './pages/admin/AdminDashboard'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import Dashboard from './pages/user/Dashboard'
import Profile from './pages/user/Profile'
import OrderHistory from './pages/user/OrderHistory'
import Wishlist from './pages/user/Wishlist'

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop/:category" element={<Shop />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmation/:orderId" element={<OrderConfirmation />} />
          <Route path="search" element={<Search />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="demo/google" element={<GoogleDemo />} />
          <Route path="demo/facebook" element={<FacebookDemo />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<OrderHistory />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="*" element={<div className="container-custom py-12"><h1 className="text-2xl">Page Not Found</h1></div>} />
        </Route>
        </Routes>
      </div>
    </ErrorBoundary>
  )
}

export default App
