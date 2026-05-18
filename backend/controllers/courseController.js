const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all courses (Library/Discovery)
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate({
      path: 'instructor',
      model: 'User', 
      select: 'name email profilePicture'
    });
    res.json(courses || []);
  } catch (err) {
    console.error("Discovery Error:", err.message);
    res.status(500).json({ success: false, msg: 'Server Error', error: err.message });
  }
};

// @desc    Get current user's enrolled courses for Dashboard
exports.getMyEnrolledCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'enrolledCourses',
      model: 'Course',
      populate: { path: 'instructor', model: 'User', select: 'name' }
    });
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user.enrolledCourses || []);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error fetching dashboard' });
  }
};

// @desc    Enroll in a course
exports.enrollInCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const [course, user] = await Promise.all([
      Course.findById(courseId),
      User.findById(req.user.id)
    ]);

    if (!course || !user) return res.status(404).json({ msg: 'Course or User not found' });

    const isAlreadyEnrolled = user.enrolledCourses.some(id => id.toString() === courseId);
    if (isAlreadyEnrolled) return res.status(400).json({ msg: 'Already enrolled' });

    user.enrolledCourses.push(courseId);
    if (!course.studentsEnrolled) course.studentsEnrolled = [];
    course.studentsEnrolled.push({ studentId: user._id });

    await Promise.all([user.save(), course.save()]);
    res.json({ success: true, msg: 'Enrolled successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Enrollment Error' });
  }
};

// @desc    Get single course details
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate({
      path: 'instructor',
      model: 'User',
      select: 'name bio profilePicture'
    });
    if (!course) return res.status(404).json({ msg: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
};

// @desc    Create a new course (Instructor Only)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, price, category, thumbnail, modules } = req.body;
    
    // Ensure modules and lessons are structured correctly for the new schema
    const formattedModules = modules.map(mod => ({
      moduleName: mod.moduleName || mod.title, // Fallback if frontend uses 'title'
      lessons: mod.lessons.map(lesson => ({
        ...lesson,
        // Ensure quizData is an array if the type is quiz
        quizData: lesson.type === 'quiz' ? (lesson.quizData || []) : []
      }))
    }));

    const newCourse = new Course({
      title, 
      description, 
      price, 
      category,
      thumbnail: thumbnail || '',
      instructor: req.user.id,
      modules: formattedModules
    });

    const course = await newCourse.save();
    res.status(201).json(course);
  } catch (err) {
    console.error("Create Course Error:", err.message);
    res.status(500).json({ msg: 'Create Course Error', error: err.message });
  }
};

// @desc    Update course (Instructor Only)
exports.updateCourse = async (req, res) => {
  try {
    // Using findByIdAndUpdate with runValidators ensures the quizData structure is checked
    const course = await Course.findByIdAndUpdate(
      req.params.id, 
      { $set: req.body }, 
      { new: true, runValidators: true }
    );
    
    if (!course) return res.status(404).json({ msg: 'Course not found' });
    res.json(course);
  } catch (err) { 
    console.error("Update Error:", err.message);
    res.status(500).json({ msg: 'Update failed', error: err.message }); 
  }
};

exports.getInstructorCourses = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user.id });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: 'Fetch failed' });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Course deleted' });
  } catch (err) { res.status(500).json({ msg: 'Delete failed' }); }
};

// --- HANDLERS FOR PROGRESS & AI ---
exports.updateProgress = async (req, res) => {
  // logic to update student progress in studentsEnrolled array
  res.json({ msg: "Progress updated" });
};

exports.evaluateAiTask = async (req, res) => {
  // Logic for your AI-Task evaluations
  res.json({ msg: "AI Task Evaluated" });
};