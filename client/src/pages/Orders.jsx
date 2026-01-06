import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchOrders();
  }, [page]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll({ page, limit: 10 });
      setOrders(response.data.orders);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching orders:', error);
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

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    const statusMap = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      shipped: 'status-shipped',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled',
      paid: 'status-paid',
      failed: 'status-failed'
    };
    return statusMap[status] || 'status-pending';
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '50vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="page container py-xl">
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h2>No orders yet</h2>
          <p className="text-muted mb-lg">Start shopping to see your orders here!</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container py-xl">
      <h1 className="text-3xl font-bold mb-lg">My Orders</h1>

      <div className="flex flex-col gap-md">
        {orders.map(order => (
          <div key={order._id} className="card">
            <div className="flex-between mb-md">
              <div>
                <p className="text-muted text-sm">Order ID</p>
                <p className="font-medium">{order._id}</p>
              </div>
              <div className="text-right">
                <p className="text-muted text-sm">Order Date</p>
                <p className="font-medium">{formatDate(order.createdAt)}</p>
              </div>
            </div>

            <div className="flex gap-lg mb-md" style={{ flexWrap: 'wrap' }}>
              <span className={`badge ${getStatusClass(order.paymentStatus)}`}>
                Payment: {order.paymentStatus}
              </span>
              <span className={`badge ${getStatusClass(order.orderStatus)}`}>
                Status: {order.orderStatus}
              </span>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)' }}>
              {order.items.map((item, idx) => (
                <div key={idx} className="flex-between py-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="flex-between mt-md" style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)' }}>
              <span className="font-bold">Total</span>
              <span className="font-bold text-primary text-lg">
                {formatPrice(order.totalAmount)}
              </span>
            </div>

            {order.shippingAddress && (
              <div className="mt-md" style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)' }}>
                <p className="text-muted text-sm mb-sm">Shipping Address</p>
                <p className="text-sm">
                  {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            ← Previous
          </button>
          <span className="text-muted">
            Page {page} of {totalPages}
          </span>
          <button
            className="pagination-btn"
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
