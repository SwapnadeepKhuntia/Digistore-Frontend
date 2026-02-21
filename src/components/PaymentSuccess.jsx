import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/store';
import '../styles/PaymentSuccess.css';

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="payment-success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Payment Successful</h1>
        <p>Your order has been placed successfully!</p>
        <p>You can now access your purchased products from your downloads section.</p>

        <div className="actions">
          <button onClick={() => navigate('/my-downloads')} className="btn btn-primary">
            View My Downloads
          </button>
          <button onClick={() => navigate('/')} className="btn btn-secondary">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
