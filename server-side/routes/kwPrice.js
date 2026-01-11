const express = require('express');
const router = express.Router();
const { getCurrentPrice, updatePrice, getPriceHistory } = require('../controllers/kwPriceController');
const { protect, authorize } = require('../middleware/auth');

// @route GET /api/kw-price
router.get('/', protect, getCurrentPrice);

// @route GET /api/kw-price/history
router.get('/history', protect, getPriceHistory);

// @route POST /api/kw-price
router.post('/', protect, authorize('admin'), updatePrice);

module.exports = router;
