const KwPrice = require('../models/KwPrice');

// Get current KW price
exports.getCurrentPrice = async (req, res, next) => {
  try {
    const price = await KwPrice.findOne().sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: price });
  } catch (err) {
    next(err);
  }
};

// Get price history
exports.getPriceHistory = async (req, res, next) => {
  try {
    const prices = await KwPrice.find()
      .sort({ updatedAt: -1 })
      .limit(10) // Get last 10 price changes
      .populate('updatedBy', 'fullName');
    
    res.status(200).json({ success: true, data: prices });
  } catch (err) {
    next(err);
  }
};

// Update KW price
exports.updatePrice = async (req, res, next) => {
  try {
    const { value } = req.body;
    if (!value || isNaN(value)) {
      return res.status(400).json({ success: false, error: 'Valid KW price required.' });
    }
    const price = await KwPrice.create({ value, updatedBy: req.user._id });
    res.status(200).json({ success: true, data: price });
  } catch (err) {
    next(err);
  }
};
