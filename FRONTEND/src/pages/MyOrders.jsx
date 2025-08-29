// src/pages/MyOrders.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchOrders = async () => {
      try {
        const res = await axios.get('https://serv-ease.onrender.com/api/bookings/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
        alert("❌ Failed to load your bookings.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleCancel = async (bookingId) => {
    const confirm = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirm) return;

    const token = localStorage.getItem('token');
    setCancellingId(bookingId);

    try {
      await axios.put(`https://serv-ease.onrender.com/api/bookings/${bookingId}/cancel`, null, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders((prev) =>
        prev.map((order) =>
          order._id === bookingId ? { ...order, status: 'Cancelled' } : order
        )
      );
    } catch (err) {
      console.error('Cancel error:', err);
      alert('❌ Failed to cancel booking.');
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <p className="text-center">🔄 Loading your orders...</p>;

  return (
    <div className="my-orders-container">
      <h2>📦 My Bookings</h2>
      {orders.length === 0 ? (
        <p>😕 You haven’t booked any services yet.</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="card-header">
                <h4>{order.service?.title || 'Service Name'}</h4>
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Time:</strong> {order.time}</p>
              <p><strong>Notes:</strong> {order.notes || '—'}</p>
              <p><strong>Booked on:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>

              {order.status !== 'Cancelled' && (
                <button
                  className="cancel-btn"
                  onClick={() => handleCancel(order._id)}
                  disabled={cancellingId === order._id}
                >
                  {cancellingId === order._id ? "Cancelling..." : "❌ Cancel Booking"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
