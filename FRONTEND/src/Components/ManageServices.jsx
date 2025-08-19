import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    icon: '',
    title: '',
    description: ''
  });

  const fetchServices = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/services');
      setServices(res.data);
    } catch (err) {
      toast.error('Failed to fetch services');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/services/${id}`);
      toast.success('🗑️ Service deleted');
      fetchServices(); // Refresh the list
    } catch (err) {
      toast.error('❌ Delete failed');
    }
  };

  const handleAddClick = () => {
    setFormData({ icon: '', title: '', description: '' });
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddService = async () => {
    try {
      await axios.post('http://localhost:5000/api/services', formData);
      toast.success('✅ Service added');
      fetchServices();
      setShowModal(false);
    } catch (err) {
      toast.error('❌ Add failed');
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4">Manage Services</h2>

      <button className="btn btn-primary mb-3" onClick={handleAddClick}>+ Add Service</button>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Icon</th>
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service._id}>
              <td>{service.icon}</td>
              <td>{service.title}</td>
              <td>{service.description}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(service._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {services.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">No services found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Service</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Icon"
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
                <textarea
                  className="form-control mb-2"
                  placeholder="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
              <div className="modal-footer">
                <button onClick={handleAddService} className="btn btn-success">Add</button>
                <button onClick={handleClose} className="btn btn-secondary">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageServices;
