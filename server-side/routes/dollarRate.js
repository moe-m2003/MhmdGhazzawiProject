const express = require('express');
const router = express.Router();
const { getCurrentRate, updateRate, getRateHistory } = require('../controllers/dollarRateController');
const { protect, authorize } = require('../middleware/auth');

// @route GET /api/dollar-rate
router.get('/', protect, getCurrentRate);

// @route GET /api/dollar-rate/history
router.get('/history', protect, getRateHistory);

// @route POST /api/dollar-rate
router.post('/', protect, authorize('admin'), updateRate);

module.exports = router;
