const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { getAllUsers, deleteUser, getDashboardStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/admin/all', protect, admin, getAllUsers);
router.delete('/:id', protect, admin, deleteUser);
router.get('/admin/dashboard', protect, admin, getDashboardStats);

module.exports = router;
