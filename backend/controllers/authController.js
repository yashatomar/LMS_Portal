const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const finalRole = role ? role.toLowerCase() : 'student';

    user = new User({
      name,
      email,
      password: hashedPassword,
      role: finalRole
    });

    await user.save();

    const payload = { user: { id: user.id, role: user.role } };
    
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ 
      token, 
      msg: 'User registered successfully',
      user: { id: user.id, name: user.name, role: user.role } 
    });
    
  } catch (err) {
    console.error("Register Error:", err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Login user & get token
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Fetch user and include password hash
    let user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 3. Create Payload
    const payload = { 
      user: { 
        id: user.id, 
        role: user.role 
      } 
    };

    // 4. Sign Token (Ensure JWT_SECRET is in .env)
    if (!process.env.JWT_SECRET) {
      console.error("CRITICAL: JWT_SECRET is not defined in .env");
      return res.status(500).send('Server Configuration Error');
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    console.log(`Login Success: ${user.email}`);

    res.json({
      token,
      user: { id: user.id, name: user.name, role: user.role }
    });

  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).send('Server Error');
  }
};