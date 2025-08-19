const Service = require('../Models/servicesModel');
const Booking = require('../Models/BookingModel');
const User = require('../Models/User');

// In adminController.js
exports.getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const topServices = await Booking.aggregate([
      { $group: { _id: "$service", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "services",
          localField: "_id",
          foreignField: "_id",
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
      totalUsers,
      totalServices,
      totalBookings,
      topServices
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
