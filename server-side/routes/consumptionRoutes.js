const express = require('express');
const { 
  createConsumption,
  getConsumptions,
  getConsumption,
  updateConsumption,
  deleteConsumption,
  getConsumptionStats
} = require('../controllers/consumptionController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Stats route
router.get('/stats', getConsumptionStats);

// Main routes
router.route('/')
  .get(getConsumptions)
  .post(createConsumption);

router.route('/:id')
  .get(getConsumption)
  .put(updateConsumption)
  .delete(deleteConsumption);

module.exports = router;
