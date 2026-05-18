const express = require('express');
const router = express.Router(); 

// Import Controllers
// Ensure these names EXACTLY match the 'exports.name' in courseController.js
const courseController = require('../controllers/courseController');

const { 
  createCourse, 
  getInstructorCourses, 
  getAllCourses, 
  enrollInCourse,
  getCourseById,
  getMyEnrolledCourses,
  updateProgress,
  updateCourse,
  deleteCourse,
  updateInstructorProfile,
  evaluateAiTask 
} = courseController;

// --- DEBUGGING GUARD ---
// This will prevent the "argument handler must be a function" crash by identifying 
// the missing function before the router tries to use it.
const requiredFunctions = [
  'createCourse', 'getInstructorCourses', 'getAllCourses', 'enrollInCourse',
  'getCourseById', 'getMyEnrolledCourses', 'updateProgress', 'updateCourse',
  'deleteCourse', 'updateInstructorProfile', 'evaluateAiTask'
];

requiredFunctions.forEach(fn => {
  if (typeof courseController[fn] !== 'function') {
    console.error(`❌ CRITICAL ERROR: Controller function "${fn}" is undefined or not exported!`);
  }
});

// Import Middlewares
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const validateId = require('../middleware/validateId');

/**
 * 1. SPECIALIZED ROUTES (Order Matters!)
 * These must stay above /:id to prevent "enrolled/me" being treated as a course ID.
 */

// Get courses the logged-in student is enrolled in
router.get('/enrolled/me', protect, getMyEnrolledCourses);

// Get courses created by the logged-in instructor
router.get('/instructor', protect, authorizeRoles('instructor'), getInstructorCourses);

// Update instructor-specific details
router.put('/instructor/update-profile', protect, authorizeRoles('instructor'), updateInstructorProfile);

// AI Task evaluation
router.post('/evaluate-ai', protect, evaluateAiTask);

/**
 * 2. BASE COLLECTION ROUTES
 */
router.route('/')
  .get(getAllCourses) // Library view
  .post(protect, authorizeRoles('instructor'), createCourse);

/**
 * 3. DYNAMIC PARAMETERIZED ROUTES (:id)
 */

// Enrollment logic
router.post('/:id/enroll', protect, validateId, enrollInCourse);

// Progress tracking
router.patch('/:id/progress', protect, validateId, updateProgress);

// Individual Course Operations
router.route('/:id')
  .get(validateId, getCourseById)
  .put(protect, authorizeRoles('instructor'), validateId, updateCourse) 
  .delete(protect, authorizeRoles('instructor'), validateId, deleteCourse);

/**
 * 4. ERROR HANDLING
 */
router.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: `Route ${req.originalUrl} not found in Course Router.` 
  });
});

module.exports = router;