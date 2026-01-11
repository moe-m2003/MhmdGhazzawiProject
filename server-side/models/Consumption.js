const mongoose = require('mongoose');

const ConsumptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  readingDate: {
    type: Date,
    required: [true, 'Reading date is required']
  },
  consumption: {
    type: Number,
    required: [true, 'Consumption value is required'],
    min: [0, 'Consumption cannot be negative']
  },
  kwPrice: {
    type: Number,
    required: true
  },
  cost: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate cost based on consumption and stored KW price
ConsumptionSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('consumption')) {
    this.cost = this.consumption * this.kwPrice;
  }
  next();
});

module.exports = mongoose.model('Consumption', ConsumptionSchema);
