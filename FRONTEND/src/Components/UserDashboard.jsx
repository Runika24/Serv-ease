import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchUserBookings = async (token) => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/bookings/my', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const sorted = res.data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setBookings(sorted);
      setError('');
    } catch (err) {
      console.error('Error fetching bookings:', err);
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate('/login');
      } else {
        setError('Failed to fetch bookings. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    let decoded;
    try {
      decoded = jwtDecode(token);
    } catch (err) {
      console.error('Invalid token:', err);
      localStorage.clear();
      navigate('/login');
      return;
    }

    if (decoded.exp * 1000 < Date.now()) {
      localStorage.clear();
      navigate('/login');
      return;
    }

    fetchUserBookings(token); // Call the function with the token
  }, [navigate]); // Add navigate to the dependency array

  const handleCancel = async (id) => {
    const token = localStorage.getItem('token');
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.put(
          `http://localhost:5000/api/bookings/${id}/cancel`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('Booking cancelled successfully!');
        fetchUserBookings(token); // Call the function again to refresh bookings
      } catch (err) {
        console.error('Cancel Error:', err);
        alert('Failed to cancel booking. Please try again.');
      }
    }
  };

  const handleReschedule = async (id) => {
    const token = localStorage.getItem('token');
    const newDate = prompt('Enter new date (YYYY-MM-DD):');
    if (!newDate || !/^\d{4}-\d{2}-\d{2}$/.test(newDate)) {
      alert('Invalid date format.');
      return;
    }
    const newTime = prompt('Enter new time (HH:MM):');
    if (!newTime || !/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(newTime)) {
      alert('Invalid time format.');
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${id}`,
        { date: newDate, time: newTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Booking rescheduled successfully!');
      fetchUserBookings(token); // Call the function again to refresh bookings
    } catch (err) {
      console.error('Reschedule Error:', err);
      alert('Failed to reschedule booking.');
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border" role="status" />
        <p>Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4">My Booking History</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {bookings.length === 0 ? (
        <div className="card text-center">
          <div className="card-body">
            <h5>No bookings yet</h5>
            <p className="text-muted">Book your first service to get started!</p>
            <button className="btn btn-primary" onClick={() => navigate('/services')}>
              Browse Services
            </button>
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Service</th>
                <th>Price</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Booked On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <strong>{booking.service?.title || 'N/A'}</strong>
                    <br />
                    <small className="text-muted">
                      {booking.service?.description?.substring(0, 50) || ''}...
                    </small>
                  </td>
                  <td>₹{booking.service?.price || 'N/A'}</td>
                  <td>{new Date(booking.date).toLocaleDateString('en-IN')}</td>
                  <td>{booking.time}</td>
                  <td>
                    <span
                      className={`badge bg-${
                        booking.status === 'Pending'
                          ? 'warning'
                          : booking.status === 'Cancelled'
                          ? 'danger'
                          : booking.status === 'Completed'
                          ? 'success'
                          : 'info'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td>{booking.notes || '-'}</td>
                  <td>{new Date(booking.createdAt).toLocaleString('en-IN')}</td>
                  <td>
                    {booking.status === 'Pending' ? (
                      <div className="btn-group-vertical btn-group-sm">
                        <button
                          className="btn btn-danger mb-1"
                          onClick={() => handleCancel(booking._id)}
                        >
                          Cancel
                        </button>
                        <button
                          className="btn btn-warning"
                          onClick={() => handleReschedule(booking._id)}
                        >
                          Reschedule
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted">N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
