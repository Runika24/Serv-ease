import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import '../styles/BookService.css';

const BookService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    notes: '',
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await axios.get(`https://serv-ease.onrender.com/api/services/${id}`);
        setService(res.data);
      } catch (error) {
        console.error('Error fetching service details:', error);
      }
    };

    fetchService();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('❌ Please log in to book a service.');
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const userEmail = decoded.email;

      if (!userEmail) {
        throw new Error("Email not found in token");
      }

      const res = await axios.post(
        `https://serv-ease.onrender.com/api/bookings`,
        {
          serviceId: id,
          status: 'Pending',
          userEmail,
          ...formData,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage('✅ Booking successful! Redirecting...');
      console.log('📦 Booking response:', res.data);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setMessage('❌ Booking failed. Please try again.');
      console.error('Booking Error:', err.response?.data || err.message);
    }

    setLoading(false);
  };

  return (
    <div className="booking-container">
      {service ? (
        <>
          <h2 className="booking-title">Book: {service.title}</h2>
          <p className="booking-description">{service.description}</p>
          <p className="booking-category">Category: {service.category}</p>
          <p className="booking-price">
            Price: <strong>₹{service.price}</strong>
          </p>

          <form onSubmit={handleSubmit} className="booking-form">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <label>Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />

            <label>Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Anything you want to mention?"
            />

            <div className="price-summary">
              <h4>Total: ₹{service.price}</h4>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </form>

          {message && (
            <p className={`booking-message ${message.includes('successful') ? 'success' : 'error'}`}>
              {message}
            </p>
          )}
        </>
      ) : (
        <p className="loading-text">Loading service details...</p>
      )}
    </div>
  );
};

export default BookService;
