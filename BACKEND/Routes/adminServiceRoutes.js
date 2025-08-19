const express = require('express');
const router = express.Router();
const {
  getAllServices,
  addService,
  updateService,
  deleteService
} = require('../Controllers/admitServiceController');

// GET all services
router.get('/services', getAllServices);

// POST a new service
router.post('/services', addService);

// PUT update a service
router.put('/services/:id', updateService);

// DELETE a service
router.delete('/services/:id', deleteService);

module.exports = router;
