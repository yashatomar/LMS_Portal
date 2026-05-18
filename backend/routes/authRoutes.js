const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// If you decide to add a protected 'get user' route later, 
// you would import 'protect' here like this:
// const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Example of how you'd use the updated middleware later:
// router.get('/me', protect, getMe);

module.exports = router;