import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ServiceAnalytics = () => {
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await axios.get('https://serv-ease.onrender.com/api/admin/analytics');
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching analytics:", err.message);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) return <p>Loading analytics...</p>;

  return (
    <div className="container">
      <h2 className="mb-4">Analytics Dashboard</h2>
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h4>Total Users</h4>
            <p className="fs-3 text-primary">{stats.totalUsers}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h4>Total Services</h4>
            <p className="fs-3 text-success">{stats.totalServices}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h4>Total Bookings</h4>
            <p className="fs-3 text-warning">{stats.totalBookings}</p>
          </div>
        </div>
      </div>

      <h4>Top 5 Booked Services</h4>
      <ul className="list-group">
        {stats.topServices.map((service, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between">
            {service.title} <span>{service.count} bookings</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceAnalytics;
