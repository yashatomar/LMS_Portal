const mongoose = require('mongoose');

const validateId = (req, res, next) => {
  const { id } = req.params;

  // This stops the "undefined" request you see in your logs
  if (!id || id === 'undefined' || !mongoose.Types.ObjectId.isValid(id)) {
    console.warn(`[VALIDATOR] Blocked malformed ID: ${id}`);
    return res.status(400).json({ 
      success: false, 
      msg: 'Invalid Course ID format. Please try reloading the dashboard.' 
    });
  }
  next();
};

module.exports = validateId;