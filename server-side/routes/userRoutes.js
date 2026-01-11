const express = require('express');
const { 
  register, 
  login, 
  logout 
} = require('../controllers/authController');

const { 
  updateProfile,
  getProfile,
  getAllUsers,
  deleteUser,
  updateUserConsumption,
  getCurrentUser
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Auth routes
router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);

// Admin route to get all users
router.get('/', protect, authorize('admin'), getAllUsers);

// Admin route to delete a user
router.delete('/:id', protect, authorize('admin'), deleteUser);

// Profile routes
router.route('/profile')
  .get(protect, getProfile)
  .put(protect, updateProfile);

// Consumption routes
router.route('/me').get(protect, getCurrentUser);

router.route('/:id/consumption').put(protect, authorize('admin'), updateUserConsumption);

module.exports = router;
