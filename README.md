# 🛍️ Professional E-Commerce Platform

A **complete, production-ready** e-commerce website built with MERN stack, featuring **Pakistani payment integration** (EasyPaisa, JazzCash, Bank Transfer), **comprehensive admin panel**, **advanced security**, and **stunning modern UI/UX** with gradient animations.

## ✨ Key Features

### 🎨 Modern Design
- **Vibrant Gradient Theme**: Pink (#FF4081) & Cyan (#00E5FF)
- **Smooth Animations**: Floating shapes, fade-in effects, hover transitions
- **Responsive Design**: Perfect on all devices
- **Material-UI v7**: Latest components with custom theming

### 🔐 Advanced Security
- JWT authentication with HTTP-only cookies
- Rate limiting (5 login attempts per 15 min)
- XSS protection & NoSQL injection prevention
- Parameter pollution protection
- Helmet.js security headers

### 💳 Pakistani Payment Integration
- ✅ **EasyPaisa** - Mobile wallet
- ✅ **JazzCash** - Mobile wallet  
- ✅ **Bank Transfer** - Manual verification
- ✅ **Stripe** - International cards

### 👨‍💼 Powerful Admin Panel
- Dashboard with real-time stats
- Product management (Add/Edit/Delete)
- Order management & tracking
- User management
- Payment verification

### 📱 Complete Pages
- Home with animated hero section
- Products catalog with filters
- Product detail with image gallery
- Shopping cart & checkout
- User authentication (Login/Register)
- About & Contact pages
- Admin dashboard

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
npm install

# Create .env file with:
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
PORT=5000

# Start server
node server.js
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env file with:
REACT_APP_API_URL=http://localhost:5000/api

# Start dev server
npm start
```

Visit `http://localhost:3000` 🎉

## 📁 Project Structure

```
project4/
├── backend/
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, security
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   └── server.js        # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, Footer
    │   ├── pages/       # All pages
    │   ├── slices/      # Redux state
    │   └── theme.js     # Material-UI theme
    └── package.json
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Sign up
- `POST /api/auth/login` - Sign in
- `POST /api/auth/logout` - Sign out

### Products
- `GET /api/products` - All products
- `GET /api/products/:id` - Single product
- `POST /api/products` - Create (admin)
- `PUT /api/products/:id` - Update (admin)
- `DELETE /api/products/:id` - Delete (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - User orders
- `GET /api/orders/admin/all` - All orders (admin)

### Pakistani Payments
- `POST /api/payment/easypaisa` - EasyPaisa checkout
- `POST /api/payment/jazzcash` - JazzCash checkout
- `POST /api/payment/bank-transfer` - Bank transfer
- `POST /api/payment/verify` - Verify payment (admin)

## 🎨 Theme Configuration

Custom Material-UI theme with:
- **Primary**: #FF4081 (Pink)
- **Secondary**: #00E5FF (Cyan)
- **Success**: #34C759
- **Typography**: Inter font family
- **Animations**: Keyframe-based (float, pulse, fadeIn)
- **Shadows**: 24 elevation levels

## 🛡️ Security Features

1. **Authentication**: JWT + HTTP-only cookies
2. **Rate Limiting**: Prevent brute force attacks
3. **Input Sanitization**: NoSQL injection prevention
4. **XSS Protection**: Clean user inputs
5. **CORS**: Configured for localhost development
6. **Helmet**: Secure HTTP headers

## 📦 Key Dependencies

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT auth
- `express-rate-limit` - Rate limiting
- `helmet`, `xss-clean`, `hpp` - Security
- `stripe` - Payment processing
- `nodemailer` - Emails

### Frontend
- `react` - UI library
- `@mui/material` - Components
- `@reduxjs/toolkit` - State management
- `react-router-dom` - Routing
- `axios` - HTTP client

## 🎯 Pages & Features

### Home Page
- Animated hero section with floating shapes
- Statistics cards (10K+ Products, 5K+ Customers)
- Call-to-action buttons

### Products Page
- Grid layout with animations
- Product cards with ratings, wishlist
- Discount badges (% OFF)
- "Rs." currency format

### Product Detail
- Image gallery with thumbnails
- Quantity selector
- Add to cart functionality
- Free shipping info (>Rs. 5000)

### Cart & Checkout
- Quantity management
- Free shipping threshold
- Pakistani payment method selection
- Shipping form validation

### Admin Panel
- Dashboard with 4 stat cards
- Tabs: Overview, Products, Orders, Users
- Product management table
- Order status tracking
- User role management

### Authentication
- Modern login/register forms
- Password visibility toggle
- Gradient backgrounds
- Form validation

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
1. Set environment variables
2. Use MongoDB Atlas for production
3. Update CORS for production domain
4. Enable HTTPS

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Set `REACT_APP_API_URL` to production API
3. Deploy build folder

## 📝 Environment Variables

### Backend `.env`
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_strong_secret_key_here
PORT=5000
STRIPE_SECRET_KEY=sk_test_...
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloudinary
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## ✅ What's Included

- ✅ Complete authentication system
- ✅ Product catalog with search/filter
- ✅ Shopping cart & checkout flow
- ✅ Pakistani payment methods (EasyPaisa, JazzCash, Bank)
- ✅ Admin panel (Products, Orders, Users management)
- ✅ Modern gradient UI with animations
- ✅ Security (Rate limiting, XSS, NoSQL injection protection)
- ✅ Email notifications
- ✅ Image upload (Cloudinary)
- ✅ Responsive design
- ✅ Error handling & validation
- ✅ CORS configuration
- ✅ HTTP-only cookies
- ✅ Password hashing
- ✅ Role-based access control

## 🎯 Future Enhancements

- Product reviews & ratings
- Wishlist implementation
- Order tracking
- Sales analytics
- Email notifications for orders
- Coupon system
- PWA capabilities
- Dark mode
- Multi-language support

## 📸 Screenshots

### Home Page
Modern hero section with gradient background and animated floating shapes.

### Products Page
Grid layout with product cards, ratings, wishlist buttons, and discount badges.

### Admin Panel
Comprehensive dashboard with stats, tabs, and management tables.

### Checkout
Multi-step checkout with Pakistani payment method selection.

## 🤝 Contributing

This is a complete professional platform ready for production. Contributions welcome!

## 📄 License

MIT License

---

**Built with ❤️ using MERN Stack**

**🔥 Production-Ready** | **🇵🇰 Pakistani Payments** | **🎨 Modern UI** | **🔐 Advanced Security** | **👨‍💼 Full Admin Panel**

For support: Open an issue or contact the development team.
# SportsShop
