import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const { addToCart, loading } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product._id, 1);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
        }}
      />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="flex-between mt-md">
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.stock > 0 ? (
            <span className="badge badge-success">In Stock</span>
          ) : (
            <span className="badge badge-error">Out of Stock</span>
          )}
        </div>
        
        {isAuthenticated && !isAdmin && product.stock > 0 && (
          <button 
            className="btn btn-primary mt-md"
            style={{ width: '100%' }}
            onClick={handleAddToCart}
            disabled={loading}
          >
            Add to Cart
          </button>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
