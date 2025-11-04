const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // Basic profile
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },

    // Optional fields
    age: { type: Number },
    role: { type: String, enum: ['student', 'parent', 'teacher', 'admin'], default: 'student' },
    grade: { type: String }, // for students
    phone: { type: String }, // for parents and teachers

    // Email verification
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    verificationExpires: { type: Date },

    // Password reset
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
