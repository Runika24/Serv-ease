// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { getAdminAnalytics, getAllUsers, updateUserRole, deleteUser } = require('../Controllers/adminController');

// Analytics
router.get('/analytics', getAdminAnalytics);

// User Management
router.get('/users', getAllUsers);         // GET all users
router.put('/users/:id', updateUserRole);  // UPDATE user role
router.delete('/users/:id', deleteUser);   // DELETE user

module.exports = router;
