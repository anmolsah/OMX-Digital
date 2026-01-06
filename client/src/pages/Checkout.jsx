import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  // Redirect to cart if empty - must be in useEffect to avoid setState during render
  useEffect(() => {
    if (cart.items?.length === 0) {
      navigate('/cart');
    }
  }, [cart.items, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const handleChange = (e) => {
    setShippingAddress(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    // Validate shipping address
    const { street, city, state, pincode, phone } = shippingAddress;
    if (!street || !city || !state || !pincode || !phone) {
      toast.error('Please fill in all shipping details');
      return;
    }

    try {
      setLoading(true);

      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error('Failed to load payment gateway');
        return;
      }

      // Create order
      const orderResponse = await orderAPI.create(shippingAddress);
      const { razorpayOrderId, amount, key } = orderResponse.data.order;

      // Razorpay options
      const options = {
        key,
        amount,
        currency: 'INR',
        name: 'ShopEase',
        description: 'Order Payment',
        order_id: razorpayOrderId,
        handler: async (response) => {
          try {
            // Verify payment
            await orderAPI.verify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            
            toast.success('Payment successful!');
            await clearCart();
            navigate('/orders');
          } catch (error) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: shippingAddress.phone
        },
        theme: {
          color: '#6366f1'
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            toast.error('Payment cancelled');
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  // Show nothing while redirecting (useEffect handles the navigation)
  if (cart.items?.length === 0) {
    return null;
  }

  return (
    <div className="page container py-xl">
      <h1 className="text-3xl font-bold mb-lg">Checkout</h1>

      <div className="grid grid-2" style={{ gap: 'var(--spacing-2xl)', alignItems: 'start' }}>
        {/* Shipping Form */}
        <div className="card">
          <h2 className="text-xl font-bold mb-lg">Shipping Address</h2>
          
          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input
              type="text"
              name="street"
              className="form-input"
              placeholder="123 Main St, Apartment 4B"
              value={shippingAddress.street}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                type="text"
                name="city"
                className="form-input"
                placeholder="Mumbai"
                value={shippingAddress.city}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">State</label>
              <input
                type="text"
                name="state"
                className="form-input"
                placeholder="Maharashtra"
                value={shippingAddress.state}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Pincode</label>
              <input
                type="text"
                name="pincode"
                className="form-input"
                placeholder="400001"
                value={shippingAddress.pincode}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="9876543210"
                value={shippingAddress.phone}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2 className="text-xl font-bold mb-lg">Order Summary</h2>
          
          {cart.items.map(item => (
            <div key={item._id} className="summary-row">
              <span>
                {item.product?.name} × {item.quantity}
              </span>
              <span>{formatPrice((item.product?.price || 0) * item.quantity)}</span>
            </div>
          ))}
          
          <div className="summary-row">
            <span>Shipping</span>
            <span className="text-success">Free</span>
          </div>
          
          <div className="summary-row">
            <span>Total</span>
            <span className="text-primary">{formatPrice(cartTotal)}</span>
          </div>

          <button
            className="btn btn-primary btn-lg mt-lg"
            style={{ width: '100%' }}
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? 'Processing...' : `Pay ${formatPrice(cartTotal)}`}
          </button>

          <p className="text-center text-muted text-sm mt-md">
            Powered by Razorpay • Secure Payment
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
