import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get('https://serv-ease.onrender.com/api/bookings/all');
      setBookings(res.data);
    } catch (error) {
      toast.error('❌ Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await axios.put(`https://serv-ease.onrender.com/api/bookings/${bookingId}`, {
        status: newStatus,
      });
      toast.success('✅ Status updated');
      fetchBookings(); // Refresh data
    } catch (err) {
      toast.error('❌ Update failed');
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const renderStatusBadge = (status) => {
    let color = "secondary";
    if (status === "Pending") color = "warning";
    if (status === "Confirmed") color = "info";
    if (status === "Completed") color = "success";
    if (status === "Cancelled") color = "danger";
    return <span className={`badge bg-${color}`}>{status}</span>;
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📋 All Bookings</h2>

      {loading ? (
        <div className="text-center p-4">
          <div className="spinner-border text-primary" role="status"></div>
          <p>Loading bookings...</p>
        </div>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.user?.name || "User"}</td>
                  <td>{booking.user?.email}</td>
                  <td>{booking.service?.title}</td>
                  <td>{new Date(booking.date).toLocaleString()}</td>
                  <td>{renderStatusBadge(booking.status)}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusUpdate(booking._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllBookings;
