import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [servicesCount, setServicesCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [topServices, setTopServices] = useState([]);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        // Call admin analytics route
        const analyticsRes = await axios.get('https://serv-ease.onrender.com/api/admin/analytics', { headers });
        const { totalUsers, totalServices, totalBookings, topServices } = analyticsRes.data;

        setUsersCount(totalUsers);
        setServicesCount(totalServices);
        setBookingsCount(totalBookings);
        setTopServices(topServices);

        // Get all bookings
        const bookingsRes = await axios.get('https://serv-ease.onrender.com/api/bookings/all', { headers });
        setBookings(bookingsRes.data);

      } catch (error) {
        console.error("Admin dashboard error:", error.message);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">🛠️ Admin Dashboard</h2>

      {/* STAT CARDS */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Users</h5>
              <p className="card-text fs-4">{usersCount}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Services</h5>
              <p className="card-text fs-4">{servicesCount}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-warning mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Bookings</h5>
              <p className="card-text fs-4">{bookingsCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* CHART */}
      <h4 className="mt-4 mb-2">📊 Top 5 Booked Services</h4>
      <div style={{ width: '100%', height: 300 }} className="mb-4">
        <ResponsiveContainer>
          <BarChart data={topServices}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* BOOKINGS TABLE */}
      <h4 className="mb-3">📋 All Bookings</h4>
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={b._id}>
                <td>{index + 1}</td>
                <td>{b.user?.name}</td>
                <td>{b.service?.title}</td>
                <td>{new Date(b.date).toLocaleString()}</td>
                <td>{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
