// src/pages/ManageServices.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    icon: "",
    title: "",
    description: "",
    price: "",
    image: ""
  });

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await axios.get("https://serv-ease.onrender.com/api/services");
      setServices(res.data);
    } catch (err) {
      toast.error("❌ Failed to fetch services");
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;

    try {
      await axios.delete(`https://serv-ease.onrender.com/api/services/${id}`);
      toast.success("🗑️ Service deleted");
      fetchServices();
      setSelectedService(null);
    } catch (err) {
      toast.error("❌ Delete failed");
    }
  };

  // Modal open
  const handleAddClick = () => {
    setFormData({ icon: "", title: "", description: "", price: "", image: "" });
    setShowModal(true);
  };

  // Modal close
  const handleClose = () => {
    setShowModal(false);
  };

  // Input change
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add service
  const handleAddService = async () => {
    try {
      await axios.post("https://serv-ease.onrender.com/api/services", formData);
      toast.success("✅ Service added");
      fetchServices();
      setShowModal(false);
    } catch (err) {
      toast.error("❌ Add failed");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manage Services</h2>

      {/* Add Service Button */}
      <button className="btn btn-primary mb-3" onClick={handleAddClick}>
        + Add Service
      </button>

      <div className="row">
        {/* Service List Table */}
        <div className="col-md-8">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>Icon</th>
                <th>Title</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr
                  key={service._id}
                  onClick={() => setSelectedService(service)}
                  style={{ cursor: "pointer" }}
                >
                  <td>{service.icon}</td>
                  <td>{service.title}</td>
                  <td>₹{service.price}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={(e) => {
                        e.stopPropagation(); 
                        handleDelete(service._id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center">
                    No services found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Service Details Panel */}
        <div className="col-md-4">
          {selectedService ? (
            <div className="card shadow-sm p-3">
              {selectedService.image && (
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="img-fluid mb-3 rounded"
                />
              )}
              <h5>{selectedService.title}</h5>
              <p>
                <strong>Price:</strong> ₹{selectedService.price}
              </p>
              <p>{selectedService.description}</p>
            </div>
          ) : (
            <p className="text-muted">Click a service to view details</p>
          )}
        </div>
      </div>

      {/* Add Service Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Service</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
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
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Image URL"
                  name="image"
                  value={formData.image}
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
                <button onClick={handleAddService} className="btn btn-success">
                  Add
                </button>
                <button onClick={handleClose} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageServices;
