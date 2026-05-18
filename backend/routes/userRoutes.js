const express = require('express');
const router = express.Router();
const { 
  getUserProfile, 
  updateUserProfile,
  updateProfilePicture 
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

/**
 * 0. Router Health Check
 * Access this at: http://localhost:5000/api/users/test
 * Use this to verify the router is correctly linked in server.js
 */
router.get('/test', (req, res) => res.json({ msg: "User Router is working!" }));

/**
 * 1. Standard Profile Routes
 * Matches: GET /api/users/profile (Fetch data)
 * Matches: PUT /api/users/profile (Update data)
 */
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

/**
 * 2. Profile Picture Update
 * Matches: PATCH /api/users/profile/avatar
 */
router.patch('/profile/avatar', protect, upload.single('image'), updateProfilePicture);

/**
 * 3. Instructor/Student Specific Redirects
 * Both roles use the same update logic, so we point them to the same controller.
 */
router.put('/instructor/update-profile', protect, updateUserProfile);
router.put('/student/update-profile', protect, updateUserProfile);

/**
 * 4. 404 Fallback within this Router
 */
router.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: `Route ${req.originalUrl} not found in User Router. Verify your URL and HTTP Method (GET/PUT/PATCH).` 
  });
});

module.exports = router;