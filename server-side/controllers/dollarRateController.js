const DollarRate = require('../models/DollarRate');

// Get current rate
exports.getCurrentRate = async (req, res, next) => {
  try {
    const rate = await DollarRate.findOne().sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: rate });
  } catch (err) {
    next(err);
  }
};

// Get rate history
exports.getRateHistory = async (req, res, next) => {
  try {
    const rates = await DollarRate.find()
      .sort({ updatedAt: -1 })
      .limit(10) // Get last 10 rate changes
      .populate('updatedBy', 'fullName');
    
    res.status(200).json({ success: true, data: rates });
  } catch (err) {
    next(err);
  }
};

// Update rate
exports.updateRate = async (req, res, next) => {
  try {
    const { value } = req.body;
    if (!value || isNaN(value)) {
      return res.status(400).json({ success: false, error: 'Valid rate required.' });
    }
    const rate = await DollarRate.create({ value, updatedBy: req.user._id });
    res.status(200).json({ success: true, data: rate });
  } catch (err) {
    next(err);
  }
};
