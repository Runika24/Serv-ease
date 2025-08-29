import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminOverview = () => {
  const [stats, setStats] = useState({
    services: 0,
    users: 0,
    bookings: 0,
    reviews: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('https://serv-ease.onrender.com/api/admin/analytics');

        setStats(res.data);
      } catch (err) {
        console.error('Error fetching admin stats:', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h2 className="mb-4">📊 Admin Overview</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card text-bg-primary mb-3 shadow">
            <div className="card-body">
              <h5 className="card-title">Services</h5>
              <p className="card-text fs-3">{stats.services}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-success mb-3 shadow">
            <div className="card-body">
              <h5 className="card-title">Users</h5>
              <p className="card-text fs-3">{stats.users}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-warning mb-3 shadow">
            <div className="card-body">
              <h5 className="card-title">Bookings</h5>
              <p className="card-text fs-3">{stats.bookings}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-danger mb-3 shadow">
            <div className="card-body">
              <h5 className="card-title">Reviews</h5>
              <p className="card-text fs-3">{stats.reviews}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
