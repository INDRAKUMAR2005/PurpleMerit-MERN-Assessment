const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  updateProfile,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Profile routes (for any authenticated user)
router.route('/profile')
  .put(protect, updateProfile);

// Admin / Manager routes
router.route('/')
  .get(protect, authorize('Admin', 'Manager'), getUsers)
  .post(protect, authorize('Admin'), createUser);

router.route('/:id')
  .get(protect, authorize('Admin', 'Manager'), getUserById)
  .put(protect, authorize('Admin', 'Manager'), updateUser)
  .delete(protect, authorize('Admin'), deleteUser);

module.exports = router;
