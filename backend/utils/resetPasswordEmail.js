const { sendEmail } = require("./email");

/**
 * Sends a role-aware password reset email
 * @param {Object} user - The user object (must include .email and optional .name)
 * @param {string} token - The reset token
 * @param {string} frontendUrl - Base frontend URL (from env or fallback)
 * @param {string} role - User role (student, parent, teacher, etc.)
 */
async function sendResetPasswordEmail(user, token, frontendUrl, role) {
  const resetLink = `${frontendUrl}/${role}/reset-password?token=${token}`;

  const html = `
    <p>Hello ${user.name || ""},</p>
    <p>You requested to reset your password. Click below to reset it (valid for 1 hour):</p>
    <p><a href="${resetLink}" target="_blank">${resetLink}</a></p>
    <p>If you did not request this, you can safely ignore this email.</p>
  `;

  await sendEmail({
    to: user.email,
    subject: "Password Reset Request",
    html,
  });
}

module.exports = { sendResetPasswordEmail };
