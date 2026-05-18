const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    default: 0
  },
  thumbnail: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Web Development', 
      'App Development', 
      'Data Science', 
      'Machine Learning', 
      'AI & Machine Learning',
      'DSA', 
      'Aptitude',
      'Placement Prep' 
    ] 
  },
  
  // STRUCTURE: Supports Multiple Modules and Multiple Lessons (Video/Quiz) per Module
  modules: [
    {
      moduleName: { 
        type: String, 
        required: [true, "Module name is required"] 
      },
      lessons: [
        {
          title: { 
            type: String, 
            required: [true, "Lesson title is required"] 
          },
          type: {
            type: String,
            enum: ['video', 'quiz', 'assignment', 'ai-task'], 
            default: 'video'
          },
          // Fields for Video lessons
          videoUrl: { 
            type: String,
            default: '' 
          },
          content: { 
            type: String,
            default: '' 
          },
          // NEW: Fields for Manual Quiz lessons
          quizData: [
            {
              question: { type: String, required: true },
              options: [{ type: String, required: true }], // Array of 4 strings
              correctAnswer: { type: Number, required: true } // Index of correct option (0-3)
            }
          ],
          aiPrompt: { type: String }, 
          isCompleted: { type: Boolean, default: false }
        }
      ]
    }
  ],

  studentsEnrolled: [
    {
      studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      enrolledAt: { type: Date, default: Date.now },
      progress: { type: Number, default: 0 } 
    }
  ],

  totalRevenue: {
    type: Number,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// VIRTUAL: Calculate total number of lessons in the course
CourseSchema.virtual('totalLessons').get(function() {
  return this.modules.reduce((total, module) => total + module.lessons.length, 0);
});

module.exports = mongoose.model('Course', CourseSchema);