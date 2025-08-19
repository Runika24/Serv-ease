const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path')
// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Forcefully load the .env file using absolute path
// dotenv.config({ path: path.resolve(__dirname, '.env') });

// Log it right after loading
console.log("🔁 CLIENT_URL:", process.env.CLIENT_URL);
// Connect to MongoDB

mongoose.connect("mongodb://localhost:27017/serveease", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Route files
const serviceRoutes = require('./Routes/servicesRoutes');
const reviewRoutes = require('./Routes/ReviewRoutes'); // updated name
const bookingRoutes = require('./Routes/BookingRoutes'); // updated name
const analyticsRoutes = require('./Routes/analytics'); // updated name
const authRoutes = require('./Routes/authRoutes');
const adminRoutes = require('./Routes/adminRoutes');
const adminServiceRoutes = require('./Routes/adminServiceRoutes')
console.log('authRoutes:', authRoutes);


// Mount routes
app.use('/api/services', serviceRoutes);
app.use('/api/reviews', reviewRoutes);         // ✅ Consistent prefix
app.use('/api/bookings', bookingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/services', adminServiceRoutes);


// Sample root route
app.get('/', (req, res) => {
  res.send('✅ ServEase API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});



// const bcrypt = require('bcryptjs');

// const password = 'Admin@123'; // or your own secure password

// bcrypt.hash(password, 10, (err, hashedPassword) => {
//   if (err) {
//     console.error('❌ Error hashing password:', err);
//   } else {
//     console.log('✅ Hashed password:', hashedPassword);
//   }
// });
//$2b$10$RKbIMqcM6RxAEAAIOW57LODy0aHNnpLN3P94V8lAJwGmRyml4x7eu