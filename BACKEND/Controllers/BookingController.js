const Booking = require('../Models/BookingModel');

// ✅ Admin: Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('service', 'title price')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ User: Create a new booking
exports.createBooking = async (req, res) => {
  const { serviceId, date, time, notes } = req.body;

  try {
    // ✅ Also pass userEmail here
    const newBooking = new Booking({
      user: req.user.id,
      userEmail: req.user.email,  // <-- This line is missing in your original
      service: serviceId,
      date,
      time,
      notes,
      status: 'Pending',
    });

    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ User: Get their own bookings (My Orders)
exports.getBookingsUserId = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('service', 'title price')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get single booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('service', 'title price');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update booking (admin status / user reschedule)
exports.updateBooking = async (req, res) => {
  const { date, time, notes, status } = req.body;

  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { date, time, notes, ...(status && { status }) },
      { new: true }
    );

    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'Cancelled' },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getBookingsByUserEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const bookings = await Booking.find({ userEmail: email }).populate('service', 'title price');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
