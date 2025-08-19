// routes/analytics.js
const express = require('express');
const router = express.Router();
const Booking = require('../Models/BookingModel');

// GET bookings count per service
router.get('/service-bookings', async (req, res) => {
  try {
    const stats = await Booking.aggregate([
      {
        $group: {
          _id: '$serviceTitle',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
