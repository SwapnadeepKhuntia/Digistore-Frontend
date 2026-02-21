import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../api/api';
import { useAuthStore, useCartStore } from '../store/store';
import '../styles/Checkout.css';

export default function Checkout() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { cart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, []);

  const handleCreateOrder = async () => {
    if (cart.items.length === 0) {
      setError('Cart is empty');
      return;
    }

    try {
      setLoading(true);
      const response = await orderAPI.createOrder();
      setOrder(response.data);
      loadRazorpayScript(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  const loadRazorpayScript = (orderData) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      const options = {
        key: 'your_razorpay_key_id',
        amount: orderData.amount,
        currency: 'INR',
        name: 'DigiStore',
        description: 'Digital Products Purchase',
        order_id: orderData.razorpayOrderId,
        handler: handlePaymentSuccess,
        prefill: {
          email: 'user@example.com',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    };
    document.body.appendChild(script);
  };

  const handlePaymentSuccess = async (response) => {
    try {
      setLoading(true);
      await orderAPI.verifyPayment({
        razorpayOrderId: response.razorpay_order_id,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpaySignature: response.razorpay_signature,
      });

      navigate('/payment-success');
    } catch (err) {
      setError('Payment verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="checkout-container">
        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.items.map((item) => (
            <div key={item.productId} className="order-item">
              <span>{item.title}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
          <div className="order-total">
            <strong>Total: ₹{(cart.totalPrice * 1.18).toFixed(2)}</strong>
          </div>
        </div>

        <div className="payment-section">
          <h2>Payment</h2>
          <p>Click below to proceed with payment via Razorpay</p>
          <button
            onClick={handleCreateOrder}
            className="btn btn-primary btn-large"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
