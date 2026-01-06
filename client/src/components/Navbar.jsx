import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          🛒 ShopEase
        </Link>

        <div className="navbar-links">
          <Link to="/products" className="navbar-link">
            Products
          </Link>

          {isAuthenticated ? (
            <>
              {!isAdmin && (
                <Link to="/cart" className="navbar-link" style={{ position: 'relative' }}>
                  Cart
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </Link>
              )}
              
              {!isAdmin && (
                <Link to="/orders" className="navbar-link">
                  Orders
                </Link>
              )}

              {isAdmin && (
                <>
                  <Link to="/admin/products" className="navbar-link">
                    Manage Products
                  </Link>
                  <Link to="/admin/orders" className="navbar-link">
                    Manage Orders
                  </Link>
                </>
              )}

              <div className="flex gap-md" style={{ alignItems: 'center' }}>
                <span className="badge badge-primary">
                  {user.name} ({user.role})
                </span>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
