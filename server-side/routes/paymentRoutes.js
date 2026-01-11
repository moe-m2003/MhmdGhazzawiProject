const express = require('express');
const router = express.Router();
const { 
  createPayment, 
  getAllPayments, 
  getUserPayments, 
  updatePaymentStatus, 
  deletePayment 
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');
const Payment = require('../models/Payment');

// @route   POST /api/payments
router.post('/', protect, authorize('admin'), createPayment);

// @route   GET /api/payments
router.get('/', protect, authorize('admin'), getAllPayments);

// @route   GET /api/payments/user/:userId
router.get('/user/:userId', protect, (req, res, next) => {
  // Allow users to access their own payments or admins to access any user's payments
  if (req.user.role === 'admin' || req.user.id === req.params.userId) {
    return getUserPayments(req, res, next);
  }
  res.status(403).json({
    success: false,
    error: 'Not authorized to access these payments'
  });
});

// @route   PUT /api/payments/:id
router.put('/:id', protect, async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id);
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        error: 'Payment not found'
      });
    }

    // Allow users to update their own payments or admins to update any payment
    if (req.user.role === 'admin' || payment.user.toString() === req.user.id) {
      return updatePaymentStatus(req, res, next);
    }

    res.status(403).json({
      success: false,
      error: 'Not authorized to update this payment'
    });
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/payments/:id
router.delete('/:id', protect, authorize('admin'), deletePayment);

module.exports = router; 