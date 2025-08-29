// AdminServicesDashboard.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button, Form } from 'react-bootstrap';

const AdminServicesDashboard = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '',
  });

  const fetchServices = async () => {
    try {
      const res = await axios.get('https://serv-ease.onrender.com/api/services');
      setServices(res.data);
    } catch (err) {
      console.error('Error fetching services:', err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await axios.delete(`https://serv-ease.onrender.com/api/services/${id}`);
        fetchServices();
      } catch (err) {
        console.error('Error deleting service:', err);
      }
    }
  };

  const handleShowModal = (service = null) => {
    setEditingService(service);
    if (service) {
      setFormData({
        title: service.title,
        description: service.description,
        icon: service.icon,
      });
    } else {
      setFormData({ title: '', description: '', icon: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        // Update service
        await axios.put(`https://serv-ease.onrender.com/api/services/${editingService._id}`, formData);
      } else {
        // Create new service
        await axios.post('https://serv-ease.onrender.com/api/services', formData);
      }
      handleCloseModal();
      fetchServices();
    } catch (err) {
      console.error('Error saving service:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Admin Service Management</h3>
      <Button variant="primary" onClick={() => handleShowModal()}>Add New Service</Button>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Icon</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td>{service.title}</td>
              <td>{service.description}</td>
              <td><i className={service.icon}></i></td>
              <td>
                <Button variant="warning" size="sm" onClick={() => handleShowModal(service)}>Edit</Button>{' '}
                <Button variant="danger" size="sm" onClick={() => handleDelete(service._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{editingService ? 'Edit Service' : 'Add Service'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" name="title" value={formData.title} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" name="description" value={formData.description} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Icon Class</Form.Label>
              <Form.Control type="text" name="icon" value={formData.icon} onChange={handleChange} required />
            </Form.Group>
            <Button variant="primary" type="submit" className="mt-3">Save</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default AdminServicesDashboard;
