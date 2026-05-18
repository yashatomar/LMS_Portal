const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // --- CORE AUTHENTICATION ---
  name: { 
    type: String, 
    required: [true, "Name is required"] 
  },
  email: { 
    type: String, 
    required: [true, "Email is required"], 
    unique: true,
    lowercase: true,
    trim: true,
    index: true // Added for faster query performance
  },
  password: { 
    type: String, 
    required: [true, "Password is required"],
    select: false // SECURITY: Prevents password from being returned in queries by default
  },
  role: { 
    type: String, 
    enum: ['student', 'admin', 'instructor'], 
    default: 'student' 
  },

  // --- ENROLLMENT & PROGRESS SYSTEM ---
  enrolledCourses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    }
  ],
  courseProgress: [
    {
      courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
      progressPercentage: { type: Number, default: 0 },
      completedModules: [String], 
      lastAccessed: { type: Date, default: Date.now }
    }
  ],

  // --- PERSONAL PROFILE DETAILS ---
  phone: { type: String, default: "" },
  city: { type: String, default: "Agra" },
  state: { type: String, default: "Uttar Pradesh" },
  education: { type: String, default: "B.Tech Computer Science" },
  specialization: { type: String, default: "Full-Stack Development (MERN)" },
  hobbies: { type: String, default: "" },
  profilePicture: { type: String, default: "" },
  bio: { type: String, default: "" },

  // --- METADATA ---
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// --- HELPER METHODS ---

// VIRTUAL: Get total count of enrolled courses
userSchema.virtual('enrollmentCount').get(function() {
  return this.enrolledCourses ? this.enrolledCourses.length : 0;
});

// METHOD: Compare password (You can call user.comparePassword from your controller)
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);