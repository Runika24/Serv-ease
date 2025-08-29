import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddService = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('https://serv-ease.onrender.com/api/services', {
        title,
        description,
        icon,
      });

      toast.success('✅ Service added successfully!');
      setTitle('');
      setDescription('');
      setIcon('');
    } catch (error) {
      console.error('Error adding service:', error);
      toast.error('❌ Failed to add service');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h3 className="mb-4">➕ Add New Service</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Service Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Haircut at Home"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Brief service description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Icon (emoji or image URL)</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., 💇 or https://image.com/icon.png"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? 'Adding...' : 'Add Service'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddService;
