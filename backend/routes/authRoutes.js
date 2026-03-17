const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile, toggleWishlist } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', auth, getUserProfile);
router.get('/me', auth, getUserProfile);
router.put('/profile', auth, updateUserProfile);
router.post('/wishlist/:productId', auth, toggleWishlist);

module.exports = router;
