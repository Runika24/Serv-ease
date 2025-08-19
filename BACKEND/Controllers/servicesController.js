// controllers/serviceController.js

const Service = require('../Models/servicesModel');

// GET all services
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single service
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST create service
exports.createService = async (req, res) => {
  const { title, description, icon } = req.body;
  const newService = new Service({ title, description, icon });
  try {
    const savedService = await newService.save();
    res.status(201).json(savedService);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT update service
exports.updateService = async (req, res) => {
  const { title, description, icon } = req.body;
  try {
    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      { title, description, icon },
      { new: true }
    );
    res.json(updatedService);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE service
exports.deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
