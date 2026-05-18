const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Ensure this path is correct

exports.protect = async (req, res, next) => {
  let token;

  // 1. Extract token from Header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Debugging log for your terminal
  console.log("AUTH CHECK - Token found:", token ? "YES" : "MISSING");

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // 2. Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /* 3. Payload Safety Net: 
      Handles both jwt.sign({ id }) AND jwt.sign({ user: { id } })
    */
    const userData = decoded.user || decoded;
    const userId = userData.id || userData._id;

    // 4. Attach User to Request (Excluding password for security)
    req.user = await User.findById(userId).select('-password');

    if (!req.user) {
      return res.status(404).json({ msg: "User no longer exists" });
    }

    next();
  } catch (err) {
    console.error("JWT ERROR:", err.message);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

/**
 * Role-based Authorization
 * Usage in routes: authorizeRoles('admin', 'instructor')
 */
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ 
        msg: `Access denied. Role '${req.user?.role || 'Guest'}' is not authorized.` 
      });
    }
    next();
  };
};