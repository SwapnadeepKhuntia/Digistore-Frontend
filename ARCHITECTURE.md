# DigiStore - Architecture & Implementation Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         DIGISTORE SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│          FRONTEND (React + Vite)           │
├────────────────────────────────────────────┤
│ • Product Listing                          │
│ • Cart Management (Zustand)                │
│ • User Authentication                      │
│ • Admin Dashboard                          │
│ • Download Management                      │
│ • Checkout & Payment (Razorpay)            │
└────────────────────┬───────────────────────┘
                     │
                     │ HTTP/REST API
                     │ (Axios)
                     ▼
┌────────────────────────────────────────────┐
│        BACKEND (Node.js + Express)         │
├────────────────────────────────────────────┤
│ Authentication                             │
│ ├─ JWT Token Generation                    │
│ ├─ Password Hashing (bcrypt)               │
│ └─ User Profile Management                 │
│                                            │
│ Product Management                         │
│ ├─ CRUD Operations                         │
│ ├─ Search & Filter                         │
│ └─ Reviews & Ratings                       │
│                                            │
│ Cart & Order Management                    │
│ ├─ Cart Operations                         │
│ ├─ Order Creation                          │
│ └─ Payment Processing                      │
│                                            │
│ Secure Downloads                           │
│ ├─ Download Token Generation               │
│ ├─ Purchase Verification                   │
│ └─ Link Expiry Management                  │
│                                            │
│ Admin Dashboard                            │
│ ├─ Statistics                              │
│ ├─ Product Management                      │
│ └─ Order Management                        │
└────────────────────┬───────────────────────┘
                     │
        ┌────────────┴────────────┬─────────────┐
        │                         │             │
        ▼                         ▼             ▼
    ┌────────┐           ┌────────────┐   ┌──────────┐
    │ MongoDB│           │  Razorpay  │   │Cloudinary│
    │Database│           │  Payment   │   │  Storage │
    └────────┘           │  Gateway   │   │   (CDN)  │
                         └────────────┘   └──────────┘
```

## Data Flow

### 1. User Registration Flow
```
User Input
    │
    ▼
Frontend Validation
    │
    ▼
POST /api/auth/register
    │
    ▼
Backend Validation
    │
    ▼
Hash Password (bcrypt)
    │
    ▼
Save to MongoDB
    │
    ▼
Generate JWT Token
    │
    ▼
Response with User & Token
    │
    ▼
Store in Zustand Store
    │
    ▼
Redirect to Home
```

### 2. Product Purchase Flow
```
Browse Products
    │
    ▼
Add to Cart (Local Storage)
    │
    ▼
Proceed to Checkout
    │
    ▼
Create Order (Backend)
    │
    ▼
Razorpay Integration
    │
    ▼
Payment Processing
    │
    ▼
Verify Payment Signature
    │
    ▼
Update Order Status (completed)
    │
    ▼
Generate Download Tokens
    │
    ▼
Clear Cart
    │
    ▼
Show Success Page
```

### 3. Secure Download Flow
```
User Request Download
    │
    ▼
Send Product ID + Token
    │
    ▼
Verify JWT Token
    │
    ▼
Verify Purchase in DB
    │
    ▼
Check Token Expiry (24h)
    │
    ▼
Generate Download URL
    │
    ▼
User Downloads File
```

## Directory Structure Explained

### Backend Structure
```
server/
├── config/
│   └── db.js                 # MongoDB connection
│
├── models/
│   ├── User.js              # User Schema
│   ├── Product.js           # Product Schema
│   ├── Order.js             # Order Schema
│   └── Cart.js              # Cart Schema
│
├── controllers/
│   ├── authController.js    # Auth Logic
│   ├── productController.js # Product Logic
│   ├── cartController.js    # Cart Logic
│   ├── orderController.js   # Order & Payment Logic
│   └── downloadController.js# Download Logic
│
├── routes/
│   ├── auth.js              # Auth Routes
│   ├── products.js          # Product Routes
│   ├── cart.js              # Cart Routes
│   ├── orders.js            # Order Routes
│   └── downloads.js         # Download Routes
│
├── middleware/
│   └── auth.js              # JWT Verification
│
├── utils/
│   └── auth.js              # Auth Helper Functions
│
├── server.js                # Main Server File
└── package.json
```

### Frontend Structure
```
src/
├── components/
│   ├── Login.jsx            # Login Form
│   ├── Register.jsx         # Registration Form
│   ├── ProductList.jsx      # Products Display
│   ├── Cart.jsx             # Shopping Cart
│   ├── Checkout.jsx         # Checkout & Payment
│   ├── PaymentSuccess.jsx   # Success Page
│   └── MyDownloads.jsx      # Download Page
│
├── admin/
│   ├── Dashboard.jsx        # Admin Dashboard
│   └── AddProduct.jsx       # Add Product Form
│
├── store/
│   └── store.js             # Zustand Store
│
├── api/
│   └── api.js               # Axios Configuration
│
├── styles/
│   ├── globals.css          # Global Styles
│   ├── Auth.css
│   ├── Products.css
│   ├── Cart.css
│   ├── Checkout.css
│   ├── Downloads.css
│   ├── AdminDashboard.css
│   └── AdminProductForm.css
│
├── App.jsx                  # Main App Component
├── main.jsx                 # Entry Point
└── index.css
```

## Key Components Explained

### 1. Zustand Store (State Management)
```javascript
// useAuthStore: Manages authentication state
- user: User object
- token: JWT Token
- setUser/setToken: Update user state
- logout: Clear state
- isAuthenticated(): Check if logged in
- isAdmin(): Check if admin role

// useCartStore: Manages shopping cart
- cart: Cart items and total
- addToCart(): Add product
- removeFromCart(): Remove product
- updateQuantity(): Change quantity
- clearCart(): Empty cart
```

### 2. API Layer
```javascript
// authAPI: Authentication endpoints
- register, login, getProfile, updateProfile, changePassword

// productAPI: Product operations
- getAll, getById, create, update, delete, getAdminProducts, addReview

// cartAPI: Cart operations
- addToCart, getCart, removeFromCart, updateCart, clearCart

// orderAPI: Order & payment operations
- createOrder, verifyPayment, getOrders, getOrderById, getAllOrders, getDashboardStats

// downloadAPI: Download operations
- generateLink, getMyDownloads
```

### 3. Authentication Flow
```javascript
// JWT Token Structure
{
  userId: "user_object_id",
  role: "user" | "admin",
  iat: timestamp,
  exp: timestamp + 7 days
}

// Token Usage:
- Stored in localStorage
- Sent in Authorization header: "Bearer token"
- Automatically added by axios interceptor
- Verified on every protected route
```

### 4. Payment Integration
```javascript
// Razorpay Order Flow:
1. Create Order on Backend
   - Generate order ID
   - Create Razorpay order
   - Save to database

2. Open Razorpay Checkout
   - User fills payment details
   - Razorpay processes payment

3. Verify Payment
   - Backend verifies signature
   - Update order status
   - Generate download tokens
   - Clear user cart

4. Download Links
   - Generate JWT tokens for each product
   - Token expires in 24 hours
   - Backend verifies before download
```

## Security Implementation

### 1. Authentication Security
```javascript
// Password Security
- bcryptjs with salt rounds 10
- Never store plain passwords
- Hash comparison during login

// Token Security
- JWT with 7-day expiry
- Tokens stored in localStorage (vulnerable in XSS)
// Better: Use httpOnly cookies
- Token refresh mechanism needed

// Download Tokens
- Separate JWT tokens for downloads
- 24-hour expiry
- One-time use per product
```

### 2. Authorization
```javascript
// Middleware-based Protection
- verifyAuth: Check if user logged in
- verifyAdmin: Check if admin role
- Token validation on every request

// Database Queries
- Filter by userId for user data
- Check ownership before update/delete
- Validate purchase before download
```

### 3. Data Protection
```javascript
// Sensitive Data Handling
- Environment variables for API keys
- CORS to prevent unauthorized access
- Helmet.js for HTTP security headers
- Input validation on backend

// File Security
- Files stored on Cloudinary (CDN)
- Direct URLs not exposed
- Download token required
- Purchase verification required
```

## Performance Optimizations

1. **Frontend**
   - Lazy loading components
   - Image optimization
   - CSS-in-JS for code splitting
   - Zustand for efficient state updates

2. **Backend**
   - Database indexing on frequently queried fields
   - Pagination for product lists
   - Caching strategies
   - Compression middleware

3. **Database**
   - Schema optimization
   - Proper foreign keys
   - Query optimization with lean()

## Testing Strategy

### Backend Testing
```bash
# API Testing Tools
- Postman
- Thunder Client
- REST Client (VSCode)

# Test Cases
- Authentication (register, login, token verification)
- Product CRUD operations
- Cart operations
- Order creation and payment verification
- Download link generation and validation
```

### Frontend Testing
```javascript
// Manual Testing Checklist
□ User registration and login
□ Product browsing and filtering
□ Add/remove from cart
□ Checkout process
□ Payment processing (test cards)
□ Download functionality
□ Admin dashboard access
□ Product management operations
```

## Deployment Checklist

- [ ] Update environment variables
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up MongoDB Atlas
- [ ] Configure Razorpay production keys
- [ ] Set up Cloudinary for file storage
- [ ] Enable database backups
- [ ] Set up error logging/monitoring
- [ ] Configure email notifications
- [ ] Set up CI/CD pipeline

---

**Last Updated**: January 2026
