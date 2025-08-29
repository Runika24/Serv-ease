import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/ServicesAdmin.css';

const API_URL = "https://serv-ease.onrender.com/api/services"; 

const ServicesAdmin = () => {
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('');
  const [description, setDescription] = useState('');
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    try {
      const res = await axios.get(API_URL);
      setServices(res.data);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, { title, icon, description });
      setTitle('');
      setIcon('');
      setDescription('');
      fetchServices();
    } catch (error) {
      console.error("Failed to add service:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchServices();
    } catch (error) {
      console.error("Failed to delete service:", error);
    }
  };

  return (
    <div className="services-admin-container">
      <h2>🛠 Manage Services</h2>
      <form onSubmit={handleAddService} className="mb-4">
        <input
          type="text"
          placeholder="Service Title"
          className="form-control mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Icon Emoji (e.g., 🛠)"
          className="form-control mb-2"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          className="form-control mb-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button className="btn btn-primary w-100">Add Service</button>
      </form>

      <ul className="list-group">
        {services.map(service => (
          <li className="list-group-item d-flex justify-content-between align-items-center" key={service._id}>
            <div>
              <h5>{service.icon} {service.title}</h5>
              <p>{service.description}</p>
            </div>
            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(service._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServicesAdmin;
