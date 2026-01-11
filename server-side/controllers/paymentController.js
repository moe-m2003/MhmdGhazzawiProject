const Payment = require('../models/Payment');
const Consumption = require('../models/Consumption');
const User = require('../models/User');

// @desc    Create a new payment
// @route   POST /api/payments
// @access  Private/Admin
exports.createPayment = async (req, res, next) => {
  try {
    const { consumptionId, userId, amount, dueDate, notes } = req.body;

    // Validate required fields
    if (!consumptionId || !userId || !amount || !dueDate) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required fields'
      });
    }

    // Check if consumption exists
    const consumption = await Consumption.findById(consumptionId);
    if (!consumption) {
      return res.status(404).json({
        success: false,
        error: 'Consumption record not found'
      });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Create payment
    const payment = await Payment.create({
      user: userId,
      consumption: consumptionId,
      amount,
      dueDate,
      notes
    });

    res.status(201).json({
      success: true,
      data: payment
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
exports.getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'fullName email phone')
      .populate('consumption', 'consumption readingDate cost')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user payments
// @route   GET /api/payments/user/:userId
// @access  Private/Admin
exports.getUserPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.params.userId })
      .populate('consumption', 'consumption readingDate cost')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update payment status
// @route   PUT /api/payments/:id
// @access  Private/Admin
exports.updatePaymentStatus = async (req, res, next) => {
  try {
    const { status, paymentMethod, notes } = req.body;

    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    // Update payment
    payment.status = status || payment.status;
    payment.paymentMethod = paymentMethod || payment.paymentMethod;
    payment.notes = notes || payment.notes;
    
    // Set paidDate if status is changed to paid
    if (status === 'paid' && payment.status !== 'paid') {
      payment.paidDate = Date.now();
    }

    await payment.save();

    res.status(200).json({
      success: true,
      data: payment
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete payment
// @route   DELETE /api/payments/:id
// @access  Private/Admin
exports.deletePayment = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    await payment.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
}; 