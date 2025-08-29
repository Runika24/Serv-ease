// src/pages/ResetPassword.jsx

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/ResetPassword.css';

const ResetPassword = () => {
  const { token } = useParams(); // comes from URL
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await axios.post(
        `https://serv-ease.onrender.com0/api/auth/reset-password/${token}`,
        { newPassword }
      );

      setMessage('✅ Password reset successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      console.error(err);
      setMessage('❌ Reset failed. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-container">
      <h2>🔐 Reset Password</h2>
      <form onSubmit={handleReset} className="reset-form">
        <label>New Password</label>
        <input
          type="password"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>
       {message && (
    <p className={`reset-message ${message.includes('success') ? 'success' : 'error'}`}>
      {message}
    </p>
  )}
      
    </div>
    
  );
};

export default ResetPassword;
