# DigiStore - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Prerequisites
- Node.js 16+ installed
- MongoDB Atlas account (free tier available)
- Razorpay test account
- Git installed

---

## Step 1: Clone & Setup Backend

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digistore

# JWT
JWT_SECRET=your_super_secret_key_12345

# Cloudinary (optional for file uploads)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay Test Keys
RAZORPAY_KEY_ID=rzp_test_your_test_key
RAZORPAY_KEY_SECRET=your_test_secret

# Email (optional)
EMAIL_USER=your_email
EMAIL_PASSWORD=your_app_password

# Server Config
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
EOF

# Install nodemon for development
npm install --save-dev nodemon

# Start backend server
npm run dev
```

✅ Backend running at: http://localhost:5000

---

## Step 2: Setup Frontend

```bash
# Go back to root directory
cd ..

# Install dependencies (if not already done)
npm install

# Start frontend development server
npm run dev
```

✅ Frontend running at: http://localhost:5173

---

## Step 3: Test the Application

### 1. Register a New Account
- Go to http://localhost:5173/register
- Fill in details and register
- You'll be logged in automatically

### 2. Create Admin Account (for testing)
- Register normally first
- Manually update user role in MongoDB:
```javascript
// In MongoDB Atlas
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### 3. Add Test Products (As Admin)
- Login as admin
- Go to "Add Product" menu
- Fill in product details:
  - Title: "Test Course"
  - Description: "A test digital course"
  - Price: 499
  - Category: "course"
  - Image URL: "https://via.placeholder.com/300"
  - File URL: "https://example.com/course.zip"
  - Filter Type: "zip"

### 4. Test Shopping Cart
- Click "Add to Cart" on products
- Go to Cart page
- Update quantities or remove items

### 5. Test Payment
- Go to Checkout
- Click "Pay Now"
- Use Razorpay test card: **4111111111111111**
- Expiry: Any future date
- CVV: Any 3 digits
- Check success page

### 6. Download Products
- Go to "My Downloads"
- Click Download (only after successful payment)

---

## MongoDB Atlas Setup

### 1. Create Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up for free account

### 2. Create Cluster
- Click "Create Cluster"
- Select "FREE" tier
- Choose region closest to you
- Wait for cluster creation

### 3. Setup Connection
```bash
# Click "Connect"
# -> "Connect your application"
# -> Copy connection string

# Update in .env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digistore
```

### 4. Create Database User
- Username: your_username
- Password: your_secure_password
- Add your IP address to whitelist

---

## Razorpay Setup

### 1. Create Account
- Go to https://dashboard.razorpay.com
- Sign up free account
- Verify email and phone

### 2. Get Test Keys
- Go to Settings -> API Keys
- Copy Test Key ID and Test Key Secret
- Add to .env file

### 3. Test Payment
Use these test cards:
```
✅ Success: 4111111111111111
❌ Failure: 4000000000000002

Expiry: Any future date (e.g., 12/25)
CVV: Any 3 digits (e.g., 123)
```

---

## Common Issues & Solutions

### Issue: "Cannot POST /api/auth/register"
**Solution**: Make sure backend is running on port 5000
```bash
cd server
npm run dev
```

### Issue: "MongoDB Connection Failed"
**Solution**: Check connection string in .env
```bash
# Make sure:
# 1. Connection string is correct
# 2. IP address is whitelisted in MongoDB Atlas
# 3. Username and password are correct
```

### Issue: "CORS Error"
**Solution**: Update FRONTEND_URL in server/.env
```bash
FRONTEND_URL=http://localhost:5173
```

### Issue: "Payment Not Processing"
**Solution**: Verify Razorpay credentials in .env
```bash
# Check:
# 1. Using TEST keys (not LIVE)
# 2. Keys are correct and copied fully
# 3. Using correct test card
```

### Issue: "Cannot Download Files"
**Solution**: Verify purchase and token validity
```bash
# Check:
# 1. Product was purchased (payment completed)
# 2. Download within 24 hours of purchase
# 3. Check backend logs for JWT errors
```

---

## Sample Test Data

### Test User
```javascript
{
  email: "test@example.com",
  password: "Test@1234"
}
```

### Test Admin
```javascript
{
  email: "admin@example.com",
  password: "Admin@1234",
  role: "admin"
}
```

### Test Product
```javascript
{
  title: "Complete React Course",
  description: "Learn React from basics to advanced",
  price: 1999,
  category: "course",
  image: "https://via.placeholder.com/300",
  fileUrl: "https://example.com/course.zip",
  fileType: "zip"
}
```

---

## API Endpoints Quick Reference

```bash
# Authentication
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
PUT    /api/auth/profile

# Products
GET    /api/products
GET    /api/products/:id
POST   /api/products              (Admin)
PUT    /api/products/:id          (Admin)
DELETE /api/products/:id          (Admin)

# Cart
POST   /api/cart/add
GET    /api/cart
POST   /api/cart/remove
PUT    /api/cart/update
DELETE /api/cart/clear

# Orders
POST   /api/orders/create
POST   /api/orders/verify-payment
GET    /api/orders
GET    /api/orders/:id

# Downloads
POST   /api/downloads/generate-link
GET    /api/downloads/my-downloads

# Admin
GET    /api/orders/admin/all-orders      (Admin)
GET    /api/orders/admin/stats           (Admin)
```

---

## Environment Variables Breakdown

```bash
# Database Connection
MONGODB_URI=mongodb+srv://user:pass@host/dbname

# JWT Secret (Use 32+ character random string)
JWT_SECRET=$(openssl rand -base64 32)

# Razorpay Test Credentials
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Server Port
PORT=5000

# Environment
NODE_ENV=development
```

---

## Useful Commands

```bash
# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Backend
npm run dev          # Start with nodemon
npm start            # Start production

# MongoDB (mongosh)
mongosh "mongodb+srv://..."
show dbs             # List databases
use digistore        # Switch database
db.users.find()      # View users
db.products.find()   # View products
```

---

## Next Steps

1. ✅ Get app running locally
2. 🧪 Test all features
3. 📝 Review the code
4. 🎨 Customize UI/UX
5. 🚀 Deploy to production

---

## Need Help?

1. Check error messages in console
2. Review ARCHITECTURE.md for system design
3. Check COMPLETE_README.md for detailed docs
4. Look at API responses in Network tab (DevTools)
5. Check backend logs in terminal

---

Happy coding! 🎉

**Created**: January 2026
**Version**: 1.0.0
