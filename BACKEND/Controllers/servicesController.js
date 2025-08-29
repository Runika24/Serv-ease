const Service = require("../Models/servicesModel");

// ✅ GET all services
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ GET single service by ID
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.status(200).json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ CREATE new service
exports.createService = async (req, res) => {
  try {
    const { title, description, icon, imageUrl, category, price } = req.body;

    const newService = new Service({
      title,
      description,
      icon,
      imageUrl,
      category,
      price,
    });

    const savedService = await newService.save();
    res.status(201).json(savedService);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ UPDATE service
exports.updateService = async (req, res) => {
  try {
    const { title, description, icon, imageUrl, category, price } = req.body;

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      { title, description, icon, imageUrl, category, price },
      { new: true, runValidators: true }
    );

    if (!updatedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json(updatedService);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ DELETE service
exports.deleteService = async (req, res) => {
  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id);

    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ message: "Service deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
