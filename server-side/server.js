const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Root route
app.get('/', (req, res) => {
  res.send('ElecTrack API is running');
});

// Import routes
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const consumptionRoutes = require('./routes/consumptionRoutes');
const contactRoutes = require('./routes/contactRoutes');
const dollarRateRoutes = require('./routes/dollarRate');
const kwPriceRoutes = require('./routes/kwPrice');
const paymentRoutes = require('./routes/paymentRoutes');

// Use routes
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/consumption', consumptionRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/dollar-rate', dollarRateRoutes);
app.use('/api/kw-price', kwPriceRoutes);
app.use('/api/payments', paymentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Server Error'
  });
});

// Set port and start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  process.exit(1);
});
