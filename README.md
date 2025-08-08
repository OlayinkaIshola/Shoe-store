# 👟 ShoeStore - Premium E-commerce Platform

A modern, full-featured e-commerce platform built with React, Redux, and Tailwind CSS. Features a complete shopping experience with dark mode, responsive design, and professional UI/UX.

![ShoeStore Preview](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=ShoeStore+E-commerce+Platform)

## ✨ Features

### 🛍️ **Complete E-commerce Experience**
- **Product Catalog** - Browse 33+ premium shoes with detailed information
- **Advanced Search** - Filter by category, brand, price, size, color, and rating
- **Shopping Cart** - Add, remove, and manage items with real-time calculations
- **Checkout Process** - Multi-step checkout with shipping and payment forms
- **Order Management** - Order confirmation and tracking system

### 🎨 **Modern Design & UX**
- **Dark/Light Theme** - Toggle between themes with system preference detection
- **Responsive Design** - Perfect on desktop, tablet, and mobile devices
- **Professional UI** - Clean, modern interface with smooth animations
- **Accessibility** - WCAG compliant with proper contrast and focus states

### 👤 **User Management**
- **Authentication** - Login, register, and password reset functionality
- **User Dashboard** - Profile management and order history
- **Wishlist** - Save favorite products for later
- **Account Settings** - Manage personal information and preferences

### 🔧 **Technical Features**
- **React 18** - Latest React with hooks and modern patterns
- **Redux Toolkit** - State management with RTK Query
- **React Router** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **Error Boundaries** - Graceful error handling
- **Performance Optimized** - Code splitting and lazy loading

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shoe-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3001`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Pages & Features

### **Public Pages**
- **Home** (`/`) - Hero section with featured products
- **Shop** (`/shop`) - Product catalog with filtering
- **Product Details** (`/product/:id`) - Detailed product view with reviews
- **Search** (`/search`) - Advanced search with filters
- **About** (`/about`) - Company information and values
- **Contact** (`/contact`) - Contact form and information
- **FAQ** (`/faq`) - Frequently asked questions

### **Shopping Flow**
- **Cart** (`/cart`) - Shopping cart management
- **Checkout** (`/checkout`) - Multi-step checkout process
- **Order Confirmation** (`/order-confirmation/:id`) - Order success page

### **Authentication**
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - New user registration
- **Forgot Password** (`/forgot-password`) - Password reset

### **User Dashboard**
- **Dashboard** (`/dashboard`) - User overview
- **Profile** (`/profile`) - Profile management
- **Orders** (`/orders`) - Order history
- **Wishlist** (`/wishlist`) - Saved products

## 🎨 Theme System

The application features a comprehensive dark/light theme system:

- **Automatic Detection** - Respects system preference
- **Manual Toggle** - Theme switcher in header
- **Persistent Storage** - Remembers user choice
- **Smooth Transitions** - Animated theme changes
- **Complete Coverage** - All components support both themes

## 🛠️ Technology Stack

### **Frontend**
- **React 18** - UI library with hooks
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

### **Build Tools**
- **Vite** - Build tool and dev server
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

### **Deployment**
- **Vercel** - Serverless deployment
- **Netlify** - Static site hosting
- **GitHub Pages** - Alternative hosting

## 📦 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Common UI components
│   ├── layout/         # Layout components
│   ├── product/        # Product-specific components
│   └── ui/             # UI utility components
├── contexts/           # React contexts
├── data/              # Mock data and constants
├── pages/             # Page components
│   ├── auth/          # Authentication pages
│   └── user/          # User dashboard pages
├── store/             # Redux store and slices
├── styles/            # Global styles
└── utils/             # Utility functions
```

## 🚀 Deployment

### **Vercel (Recommended)**

1. **Connect to Vercel**
   - Import project from GitHub
   - Vercel will auto-detect Vite configuration

2. **Deploy**
   ```bash
   vercel --prod
   ```

### **Netlify**

1. **Build and Deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### **Manual Deployment**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload `dist/` folder** to your hosting provider

## 🔧 Configuration

### **Environment Variables**
Create a `.env` file for environment-specific settings:

```env
VITE_API_URL=https://api.yourstore.com
VITE_STRIPE_PUBLIC_KEY=pk_test_...
VITE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

### **Customization**
- **Colors** - Edit `tailwind.config.js` for brand colors
- **Fonts** - Update font imports in `index.css`
- **Logo** - Replace logo files in `public/` directory

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email support@shoestore.com or join our Slack channel.

---

**Built with ❤️ using React, Redux, and Tailwind CSS**
