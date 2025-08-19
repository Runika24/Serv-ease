import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/ServiceCards.css';

const ServiceCards = ({ searchQuery }) => {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/services');
        setServices(res.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
  }, []);

  // Categorize based on title keyword
  const categorizeService = (title) => {
    const lower = title.toLowerCase();
    if (lower.includes('salon') || lower.includes('beauty')) return 'Salon Services';
    if (lower.includes('clean') || lower.includes('maid')) return 'Cleaning Services';
    if (lower.includes('repair') || lower.includes('ac') || lower.includes('plumber')) return 'Home Repairs';
    return 'Other Services';
  };

  const categorizedServices = services.reduce((acc, service) => {
    const category = categorizeService(service.title);
    if (!acc[category]) acc[category] = [];
    acc[category].push(service);
    return acc;
  }, {});

  const filterServices = (serviceList) => {
    if (!searchQuery) return serviceList;
    return serviceList.filter((s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleBookNow = (id) => navigate(`/book/${id}`);
  const handleSeeDetails = (id) => navigate(`/service/${id}`);

  return (
    <div className="container my-5">
      {Object.keys(categorizedServices).map((category) => {
        const filtered = filterServices(categorizedServices[category]);
        if (filtered.length === 0) return null;

        return (
          <div key={category}>
            <h4 className="mb-3 mt-4">{category}</h4>
            <div className="row">
              {filtered.map((service) => (
                <div key={service._id} className="col-md-4">
                  <div className="card text-center shadow mb-4 service-card">
                    <div className="card-body">
                      <div className="service-icon">{service.icon}</div>
                      <h5 className="card-title mt-2">{service.title}</h5>
                      <p className="text-muted">{service.description}</p>

                      {isLoggedIn ? (
                        <>
                          <button className="btn btn-outline-primary me-2" onClick={() => handleBookNow(service._id)}>
                            Book Now
                          </button>
                          <button className="btn btn-outline-secondary" onClick={() => handleSeeDetails(service._id)}>
                            See Details
                          </button>
                        </>
                      ) : (
                        <p className="text-muted">🔒 Login to book or see more</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {services.length === 0 && <p className="text-center">No services available.</p>}
    </div>
  );
};

export default ServiceCards;
