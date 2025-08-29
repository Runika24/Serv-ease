const express = require('express');
const router = express.Router();
const bookingController = require('../Controllers/BookingController');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, bookingController.createBooking);
router.get('/my', authMiddleware, bookingController.getBookingsUserId);
router.get('/all', bookingController.getAllBookings);
router.get('/:id', bookingController.getBookingById);
router.put('/:id', bookingController.updateBooking);
router.put('/:id/cancel', bookingController.cancelBooking);
router.delete('/:id', bookingController.deleteBooking);
router.get('/user/:email', bookingController.getBookingsByUserEmail);

module.exports = router;
