import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();
  const { addToCart, loading: cartLoading } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getOne(id);
      setProduct(response.data.product);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(product._id, quantity);
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '50vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-xl text-center">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn btn-primary mt-lg">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="page container py-xl">
      <button onClick={() => navigate(-1)} className="btn btn-secondary mb-lg">
        ← Back
      </button>

      <div className="grid grid-2" style={{ gap: 'var(--spacing-2xl)' }}>
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)'
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
            }}
          />
        </div>

        {/* Product Info */}
        <div>
          <span className="badge badge-primary mb-md">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
          
          <h1 className="text-3xl font-bold mb-md">{product.name}</h1>
          
          <p className="text-muted mb-lg" style={{ lineHeight: 1.8 }}>
            {product.description}
          </p>

          <div className="flex gap-lg mb-lg" style={{ alignItems: 'center' }}>
            <span className="text-3xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.stock > 0 ? (
              <span className="badge badge-success">
                {product.stock} in stock
              </span>
            ) : (
              <span className="badge badge-error">Out of Stock</span>
            )}
          </div>

          {isAuthenticated && !isAdmin && product.stock > 0 && (
            <div className="card" style={{ marginTop: 'var(--spacing-xl)' }}>
              <div className="flex gap-lg" style={{ alignItems: 'center' }}>
                <div className="quantity-control">
                  <button
                    className="quantity-btn"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span style={{ width: '40px', textAlign: 'center' }}>{quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>

                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleAddToCart}
                  disabled={cartLoading}
                  style={{ flex: 1 }}
                >
                  {cartLoading ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            </div>
          )}

          {!isAuthenticated && (
            <div className="card" style={{ marginTop: 'var(--spacing-xl)' }}>
              <p className="text-muted">
                Please <a href="/login" className="text-primary">login</a> to add items to cart.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
