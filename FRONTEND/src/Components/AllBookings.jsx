import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/bookings/all');
      setBookings(res.data);
    } catch (error) {
      toast.error('❌ Failed to fetch bookings');
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${bookingId}`, {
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
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4">All Bookings</h2>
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
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking.user?.name || "User"}</td>
              <td>{booking.user?.email}</td>
              <td>{booking.service?.title}</td>
              <td>{new Date(booking.date).toLocaleString()}</td>
              <td>{booking.status}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={booking.status}
                  onChange={(e) => handleStatusUpdate(booking._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No bookings found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllBookings;
