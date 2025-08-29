const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path')
// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

app.use(cors());
app.use(express.json());


console.log("🔁 CLIENT_URL:", process.env.CLIENT_URL);


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Route files
const serviceRoutes = require('./Routes/servicesRoutes');
const reviewRoutes = require('./Routes/ReviewRoutes'); 
const bookingRoutes = require('./Routes/BookingRoutes');
const analyticsRoutes = require('./Routes/analytics'); 
const authRoutes = require('./Routes/authRoutes');
const adminRoutes = require('./Routes/adminRoutes');
const adminServiceRoutes = require('./Routes/adminServiceRoutes')
console.log('authRoutes:', authRoutes);


app.use('/api/services', serviceRoutes);
app.use('/api/reviews', reviewRoutes);         
app.use('/api/bookings', bookingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/services', adminServiceRoutes);

app.use(express.static(path.join(process.cwd(), 'FRONTEND/dist')));


app.get('/', (req, res) => {
  res.send('✅ ServEase API is running...');
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


