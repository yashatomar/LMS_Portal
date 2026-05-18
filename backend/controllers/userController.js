const User = require('../models/User');

// --- 1. GET PROFILE ---
// Matches: GET /api/users/profile
const getUserProfile = async (req, res) => {
  try {
    // Debug Log: If you see this in your terminal, the route is working!
    console.log("Profile request received for User ID:", req.user?._id || req.user?.id);

    // Fallback check if protect middleware didn't attach user
    if (!req.user) {
      return res.status(401).json({ msg: 'Not authorized, no user data found in request' });
    }

    const userId = req.user._id || req.user.id;
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ msg: 'User profile not found in database' });
    }

    // Returning structured data
    res.json({
      _id: user._id,
      name: user.name || '',
      email: user.email,
      phone: user.phone || '',
      city: user.city || 'Agra',
      state: user.state || 'Uttar Pradesh',
      education: user.education || 'B.Tech CS - 3rd Year',
      specialization: user.specialization || 'Full-Stack (MERN)',
      hobbies: user.hobbies || 'Sketching and Creative Design',
      profilePicture: user.profilePicture || ''
    });
  } catch (error) {
    console.error("Get Profile Error:", error.message);
    res.status(500).json({ msg: 'Server Error fetching profile', error: error.message });
  }
};

// --- 2. UPDATE PROFILE ---
// Matches: PUT /api/users/profile
const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    // Dynamic field update
    const allowedUpdates = ['name', 'phone', 'city', 'state', 'education', 'specialization', 'hobbies'];
    
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    const updatedUser = await user.save();
    
    // Return the updated object without the password
    const userResponse = updatedUser.toObject();
    delete userResponse.password;
    
    res.json(userResponse);
  } catch (error) {
    console.error("Update Profile Error:", error.message);
    res.status(500).json({ msg: 'Update failed', error: error.message });
  }
};

// --- 3. UPDATE AVATAR ---
// Matches: PATCH /api/users/profile/avatar
const updateProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    const userId = req.user._id || req.user.id;
    const user = await User.findById(userId);
    
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Storing relative path for the frontend to access
    user.profilePicture = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({ 
      success: true,
      profilePicture: user.profilePicture 
    });
  } catch (error) {
    res.status(500).json({ msg: 'Avatar upload failed', error: error.message });
  }
};

// Ensure these names match the imports in your userRoutes.js EXACTLY
module.exports = {
  getUserProfile,
  updateUserProfile,
  updateProfilePicture
};