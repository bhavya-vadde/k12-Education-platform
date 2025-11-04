const express = require('express');
const { register } = require('../controllers/auth/registerController');
const { verifyEmail } = require('../controllers/auth/verifyController');
const { login } = require('../controllers/auth/loginController');
const { forgotPassword, resetPassword } = require('../controllers/auth/passwordController');

const router = express.Router();

// Register new user
router.post('/register', register);

// Verify email after registration
router.post('/verify-email', verifyEmail);

// Login with email + password
router.post('/login', login);

// Forgot password
router.post('/forgot-password', forgotPassword);

// Reset password
router.post('/reset-password', resetPassword);

module.exports = router;
