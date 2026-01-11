const mongoose = require('mongoose');

const DollarRateSchema = new mongoose.Schema({
  value: {
    type: Number,
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('DollarRate', DollarRateSchema);
