# DigiStore - Complete E-Commerce Platform for Digital Products

🚀 A full-stack e-commerce application for selling digital products (courses, e-books, templates, etc.)

## Features

### 🔐 Authentication & User Management
- User Registration & Login (JWT Token)
- Password Hashing with bcrypt
- Profile Update
- Role-based Access (User / Admin)
- Password Change

### 📦 Product Management
- Admin Product Upload
- Product Details (Title, Description, Price, Image, File)
- File Upload Support (PDF, ZIP, Course files)
- Product Edit & Delete
- Search & Filter Products
- Category Management

### 🛒 Shopping Cart & Checkout
- Add/Remove Products from Cart
- Quantity Update
- Real-time Price Calculation
- Secure Checkout Process

### 💳 Payment Integration
- Razorpay Payment Gateway
- Order Creation
- Payment Verification & Confirmation
- Payment Success/Failure Handling

### 📦 Order Management
- User Purchase History
- Order Status Tracking
- Payment Status Verification
- Order Details Page

### 📥 Secure Digital Download System
- Backend Verification (User must have purchased)
- Secure Download Token (JWT-based, 24-hour expiry)
- Direct File URL Protection
- Download Link Generation

### 👨‍💼 Admin Dashboard
- Total Users Statistics
- Total Products Count
- Total Sales & Revenue Calculation
- Sales Chart (Chart.js)
- Top Products Display
- Order Management

## Tech Stack

### Frontend
- **React 19** - UI Library
- **Vite** - Build Tool
- **React Router** - Navigation
- **Zustand** - State Management
- **Axios** - HTTP Client
- **Chart.js** - Charts & Graphs
- **React Icons** - Icon Library

### Backend
- **Node.js & Express** - Server Framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **Razorpay** - Payment Gateway
- **Multer** - File Upload
- **Helmet** - Security
- **CORS** - Cross-Origin Support

## Project Structure

```
DigiStore/
├── server/                 # Backend
│   ├── config/            # Database Configuration
│   ├── controllers/       # Business Logic
│   ├── middleware/        # Auth & Custom Middleware
│   ├── models/            # MongoDB Models
│   ├── routes/            # API Routes
│   ├── utils/             # Utility Functions
│   ├── server.js          # Main Entry Point
│   └── package.json
│
├── src/                   # Frontend
│   ├── components/        # React Components
│   ├── pages/            # Page Components
│   ├── admin/            # Admin Dashboard
│   ├── store/            # Zustand Store
│   ├── api/              # API Calls
│   ├── styles/           # CSS Files
│   ├── App.jsx           # Main App Component
│   └── main.jsx          # Entry Point
│
├── public/               # Static Files
├── package.json          # Frontend Dependencies
└── vite.config.js        # Vite Configuration
```

## Installation & Setup

### 1. Prerequisites
- Node.js (v16+)
- MongoDB (Local or MongoDB Atlas)
- Razorpay Account

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your credentials
# MONGODB_URI=your_mongodb_connection
# JWT_SECRET=your_secret_key
# RAZORPAY_KEY_ID=your_key
# RAZORPAY_KEY_SECRET=your_secret

# Start the server
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend Setup

```bash
# Navigate to root directory (if not already there)
cd ..

# Install dependencies
npm install

# Create .env (if needed, already has defaults)
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
# App runs on http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User Registration
- `POST /api/auth/login` - User Login
- `GET /api/auth/profile` - Get User Profile
- `PUT /api/auth/profile` - Update Profile
- `POST /api/auth/change-password` - Change Password

### Products
- `GET /api/products` - Get All Products (with filters)
- `GET /api/products/:id` - Get Product Details
- `POST /api/products` - Add Product (Admin only)
- `PUT /api/products/:id` - Update Product (Admin only)
- `DELETE /api/products/:id` - Delete Product (Admin only)
- `GET /api/products/admin/my-products` - Get Admin's Products
- `POST /api/products/:id/review` - Add Product Review

### Cart
- `POST /api/cart/add` - Add to Cart
- `GET /api/cart` - Get Cart
- `POST /api/cart/remove` - Remove from Cart
- `PUT /api/cart/update` - Update Cart Item
- `DELETE /api/cart/clear` - Clear Cart

### Orders
- `POST /api/orders/create` - Create Order
- `POST /api/orders/verify-payment` - Verify Payment
- `GET /api/orders` - Get User Orders
- `GET /api/orders/:id` - Get Order Details
- `GET /api/orders/admin/all-orders` - Get All Orders (Admin)
- `GET /api/orders/admin/stats` - Get Dashboard Stats (Admin)

### Downloads
- `POST /api/downloads/generate-link` - Generate Download Link
- `GET /api/downloads/my-downloads` - Get Purchased Products

## Usage Guide

### For Users

1. **Register Account**
   - Go to `/register` and create an account
   - Enter name, email, password, and optional phone

2. **Browse Products**
   - Home page displays all digital products
   - Filter by category or search by keyword
   - Sort by price or newest

3. **Add to Cart**
   - Click "Add to Cart" on any product
   - Update quantities in cart

4. **Checkout**
   - Click "Proceed to Checkout"
   - Review order summary
   - Click "Pay Now" to proceed with Razorpay

5. **Download Products**
   - Go to "My Downloads" after successful payment
   - Click Download button for each product
   - Download link valid for 24 hours

### For Admins

1. **Login as Admin**
   - Login with admin account
   - Admin dashboard shows total stats

2. **Add Products**
   - Go to "Add Product" menu
   - Fill in product details
   - Upload file URL and image
   - Submit to add product

3. **View Dashboard**
   - See total users, products, orders, revenue
   - View sales trends and top products

## Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (user/admin),
  profileImage: String,
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model
```javascript
{
  title: String,
  description: String,
  price: Number,
  image: String,
  fileUrl: String,
  fileType: String (pdf/zip/course),
  category: String,
  admin: ObjectId (User),
  totalSales: Number,
  rating: Number,
  reviews: Array,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  orderId: String,
  userId: ObjectId (User),
  products: Array,
  totalAmount: Number,
  paymentStatus: String,
  razorpayOrderId: String,
  razorpayPaymentId: String,
  downloadLinks: Array,
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

✅ **JWT Tokens** - Secure user authentication (7-day expiry)
✅ **bcrypt Hashing** - Password encryption
✅ **Download Tokens** - JWT tokens for file access (24-hour expiry)
✅ **Backend Verification** - Verify purchase before download
✅ **Helmet** - HTTP security headers
✅ **CORS** - Cross-origin request control
✅ **Environment Variables** - Sensitive data protection

## Interview Talking Points

🔥 **Secure Download System** - Backend verifies user purchase before generating download link
🔥 **JWT Token-based Auth** - Token expires after 7 days, refresh mechanism
🔥 **Role-based Access** - Different permissions for users vs admins
🔥 **Payment Gateway Integration** - Razorpay for secure payments
🔥 **State Management** - Zustand for efficient client-side state
🔥 **Database Integrity** - References between collections, proper indexing
🔥 **Error Handling** - Validation on backend and frontend
🔥 **REST API Design** - RESTful endpoints with proper HTTP methods

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digistore
JWT_SECRET=your_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=api_key
CLOUDINARY_API_SECRET=api_secret
RAZORPAY_KEY_ID=razorpay_key
RAZORPAY_KEY_SECRET=razorpay_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=app_password
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Testing

### Manual Testing
1. Register with a test email
2. Add test products (as admin)
3. Add products to cart
4. Process payment (use Razorpay test cards)
5. Verify download link generation
6. Check admin dashboard

### Razorpay Test Cards
```
Success: 4111111111111111
Failure: 4000000000000002
```

## Troubleshooting

**CORS Error?**
- Ensure FRONTEND_URL in backend .env matches your frontend URL

**Payment Not Processing?**
- Check Razorpay API keys in .env
- Verify MongoDB connection

**Download Not Working?**
- Ensure JWT token is valid
- Check token expiry time
- Verify user has purchased product

## Future Enhancements

- [ ] Email notifications for orders
- [ ] User reviews and ratings system
- [ ] Coupon/discount codes
- [ ] Wishlist functionality
- [ ] Multiple payment gateways
- [ ] Order refunds
- [ ] Automated email receipts
- [ ] Advanced analytics

## Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy dist folder to Vercel
```

### Backend (Heroku/Railway)
```bash
# Add Procfile
# Deploy server directory
```

## License

MIT License - Feel free to use for personal and commercial projects

## Support

For issues or questions, create an issue in the repository or contact support@digistore.com

---

**Made with ❤️ by Your Name**
