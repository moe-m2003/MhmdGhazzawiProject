const express = require('express');
const {
  createContact,
  getContacts,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public route - anyone can submit a contact message
router.post('/', createContact);

// Protected admin routes
router.use(protect);
router.use(authorize('admin'));

router
  .route('/')
  .get(getContacts);

router
  .route('/:id')
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
