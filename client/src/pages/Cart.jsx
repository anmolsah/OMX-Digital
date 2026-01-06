import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, loading, updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  if (cart.items?.length === 0) {
    return (
      <div className="page container py-xl">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p className="text-muted mb-lg">Add some products to get started!</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container py-xl">
      <h1 className="text-3xl font-bold mb-lg">Shopping Cart</h1>

      <div className="grid grid-2" style={{ gap: 'var(--spacing-2xl)', alignItems: 'start' }}>
        {/* Cart Items */}
        <div>
          {cart.items.map(item => (
            <div key={item._id} className="cart-item">
              <img
                src={item.product?.image}
                alt={item.product?.name}
                className="cart-item-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                }}
              />
              
              <div className="cart-item-info">
                <h3 className="font-bold">{item.product?.name}</h3>
                <p className="text-muted text-sm">{item.product?.category}</p>
                <p className="text-primary font-bold mt-sm">
                  {formatPrice(item.product?.price || 0)}
                </p>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-control">
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    disabled={item.quantity <= 1 || loading}
                  >
                    −
                  </button>
                  <span style={{ width: '40px', textAlign: 'center' }}>{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product?.stock || loading}
                  >
                    +
                  </button>
                </div>
                
                <p className="font-bold">
                  {formatPrice((item.product?.price || 0) * item.quantity)}
                </p>
                
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item._id)}
                  disabled={loading}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2 className="text-xl font-bold mb-lg">Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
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
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>

          <Link 
            to="/products" 
            className="btn btn-secondary mt-md"
            style={{ width: '100%', display: 'block', textAlign: 'center' }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
