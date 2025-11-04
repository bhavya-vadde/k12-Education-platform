const jwt = require("jsonwebtoken");

// Generate JWT token for user
function generateJwt(user) {
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };

  const secret = process.env.JWT_SECRET || "your-secret-key-change-in-production";
  const options = {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  };

  return jwt.sign(payload, secret, options);
}

// Verify JWT token
function verifyJwt(token) {
  const secret = process.env.JWT_SECRET || "your-secret-key-change-in-production";
  return jwt.verify(token, secret);
}

module.exports = { generateJwt, verifyJwt };

