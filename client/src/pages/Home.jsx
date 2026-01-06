import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll({ limit: 4 });
        setFeaturedProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <h1 className="hero-title">Welcome to ShopEase</h1>
        <p className="hero-subtitle">
          Discover amazing products at unbeatable prices. Quality meets convenience in every purchase.
        </p>
        <Link to="/products" className="btn btn-primary btn-lg">
          Shop Now →
        </Link>
      </section>

      {/* Features */}
      <section className="container py-xl">
        <div className="grid grid-3">
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>🚚</div>
            <h3 className="font-bold mb-sm">Fast Delivery</h3>
            <p className="text-muted">Free shipping on orders above ₹500</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>🔒</div>
            <h3 className="font-bold mb-sm">Secure Payment</h3>
            <p className="text-muted">Powered by Razorpay for safe transactions</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>💯</div>
            <h3 className="font-bold mb-sm">Quality Assured</h3>
            <p className="text-muted">100% genuine products guaranteed</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-xl">
        <div className="flex-between mb-lg">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/products" className="btn btn-secondary">
            View All →
          </Link>
        </div>
        
        {loading ? (
          <div className="flex-center py-xl">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="grid grid-4">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container py-xl">
        <div className="card text-center" style={{ padding: 'var(--spacing-2xl)' }}>
          <h2 className="text-2xl font-bold mb-md">Ready to Start Shopping?</h2>
          <p className="text-muted mb-lg">
            Create an account to save your favorites and track your orders.
          </p>
          <div className="flex-center gap-md">
            <Link to="/register" className="btn btn-primary btn-lg">
              Create Account
            </Link>
            <Link to="/products" className="btn btn-secondary btn-lg">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
