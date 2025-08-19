const express = require('express');
const router = express.Router();
const bookingController = require('../Controllers/BookingController');
const authMiddleware = require('../middleware/auth');

// ✅ Create a booking (User required)
router.post('/', authMiddleware, bookingController.createBooking);

// ✅ Get bookings for the logged-in user
router.get('/my', authMiddleware, bookingController.getBookingsUserId);

// ✅ Admin: Get all bookings
router.get('/all', bookingController.getAllBookings);

// ✅ Get single booking by ID
router.get('/:id', bookingController.getBookingById);

// ✅ Update booking (admin or user reschedule)
router.put('/:id', bookingController.updateBooking);

// ✅ Cancel booking (User/Admin)
router.put('/:id/cancel', bookingController.cancelBooking);

// ✅ Delete booking
router.delete('/:id', bookingController.deleteBooking);
router.get('/user/:email', bookingController.getBookingsByUserEmail);

module.exports = router;
