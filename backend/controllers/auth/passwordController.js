const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const { sendResetPasswordEmail } = require("../../utils/resetPasswordEmail");

// ----------------- FORGOT PASSWORD -----------------
exports.forgotPassword = async (req, res) => {
  try {
    const { email, role } = req.body || {};
    if (!email || !role) {
      return res.status(400).json({ error: "Email and role are required" });
    }

    // Find user by email + role
    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Generate token + expiry
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    // Send reset email (role-aware link inside emailUtils)
    await sendResetPasswordEmail(
      user,
      resetToken,
      process.env.FRONTEND_URL || "http://localhost:3000",
      role
    );

    res.status(200).json({ message: "Password reset link sent to email." });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ error: "Failed to process request" });
  }
};

// ----------------- RESET PASSWORD -----------------
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword, role } = req.body || {};
    if (!token || !newPassword || !role) {
      return res.status(400).json({ error: "Token, new password, and role are required" });
    }

    // Find user by token + role + valid expiry
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
      role,
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid or expired reset link" });
    }

    // Hash new password
    user.password = await bcrypt.hash(newPassword, 12);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({ message: "Password reset successfully!" });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ error: "Failed to reset password" });
  }
};
