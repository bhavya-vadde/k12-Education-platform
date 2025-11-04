const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const { generateJwt } = require("../../utils/jwtUtils");

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email and password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.isVerified) return res.status(400).json({ error: "Please verify your email before logging in" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ error: "Invalid password" });

    if (role && user.role !== role) {
      return res.status(400).json({ error: `User is registered as ${user.role}, not ${role}` });
    }

    const token = generateJwt(user);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        grade: user.grade,
        phone: user.phone,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Failed to login" });
  }
};
