const User = require("../../models/User");

// VERIFY EMAIL
exports.verifyEmail = async (req, res) => {
  try {
    const { token, email } = req.body || {};
    if (!token || !email) return res.status(400).json({ error: "Verification token and email are required" });

    const user = await User.findOne({
      email,
      verificationToken: token,
      verificationExpires: { $gt: new Date() },
    });

    if (!user) return res.status(400).json({ error: "Invalid or expired verification link" });

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully!" });
  } catch (err) {
    console.error("Verify email error:", err);
    return res.status(500).json({ error: "Failed to verify email" });
  }
};
