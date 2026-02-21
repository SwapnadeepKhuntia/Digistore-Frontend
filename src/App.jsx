import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuthStore, useCartStore } from './store/store';
import './styles/globals.css';
import './App.css';

// // Components
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import PaymentSuccess from './components/PaymentSuccess';
import MyDownloads from './components/MyDownloads';

// // Admin
import AdminDashboard from './admin/Dashboard';
import AddProduct from './admin/AddProduct';

function Header() {
  const { user, logout, isAuthenticated, isAdmin } = useAuthStore();
  const { cart } = useCartStore();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          DigiStore
        </Link>

        <nav className="nav">
          <Link to="/">Shop</Link>
          {isAuthenticated() && <Link to="/my-downloads">My Downloads</Link>}
          {isAdmin() && (
            <>
              <Link to="/admin/dashboard">Dashboard</Link>
              <Link to="/admin/add-product">Add Product</Link>
            </>
          )}
        </nav>

        <div className="header-right">
          <Link to="/cart" className="cart-link">
            Cart ({cart.items.length})
          </Link>
          {isAuthenticated() ? (
            <div className="user-menu">
              <span>{user?.name}</span>
              <button 
              onClick={logout}
              className="btn btn-secondary">
                Logout
              </button>
            </div>
          ) : ( 
            <>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
              <Link to="/register" className="btn btn-secondary">
                Register
              </Link>
            </>
          )}
        </div> 
      </div>
    </header>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/my-downloads" element={<MyDownloads />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/add-product" element={<AddProduct />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
