const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const { sendVerificationEmail } = require("../../utils/emailUtils");

// REGISTER USER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role = "student", grade, phone } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ error: "name, email, and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "User already exists with this email" });

    const hashedPassword = await bcrypt.hash(password, 12);

    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
      isVerified: false,
    };

    if (role === "student" && grade) userData.grade = grade;
    if ((role === "parent" || role === "teacher") && phone) userData.phone = phone;

    const user = await User.create(userData);

    const verificationToken = await sendVerificationEmail(
      user,
      process.env.FRONTEND_URL || "http://localhost:3000"
    );

    user.verificationToken = verificationToken;
    user.verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    return res.status(201).json({
      message: "Registration successful! Please check your email to verify your account.",
      user: { id: user._id, email: user.email, name: user.name, role: user.role },
    });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ error: "Failed to register user" });
  }
};
