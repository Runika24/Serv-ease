// controllers/adminController.js
const Service = require('../Models/servicesModel');
const Booking = require('../Models/BookingModel');
const User = require('../Models/User');

// ----------------- ADMIN ANALYTICS -----------------
exports.getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const topServices = await Booking.aggregate([
      {
        $group: { _id: "$service", count: { $sum: 1 } }
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "services",          // services collection name
          localField: "_id",         // service _id from booking
          foreignField: "_id",       // match with services _id
          as: "serviceDetails"
        }
      },
      { $unwind: "$serviceDetails" },
      {
        $project: {
          _id: 0,
          title: "$serviceDetails.title",
          count: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      totalUsers,
      totalServices,
      totalBookings,
      topServices
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ----------------- MANAGE USERS -----------------

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // password field remove
    res.status(200).json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Update user role (user → admin OR admin → user)
exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Delete a user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
