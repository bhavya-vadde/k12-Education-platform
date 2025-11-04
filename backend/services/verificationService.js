const crypto = require("crypto");
const { sendEmail } = require("../utils/email");

// Generate verification token
function generateVerificationToken() {
  return crypto.randomBytes(32).toString("hex");
}

// Send verification email
async function sendVerificationEmail(user, frontendUrl) {
  const token = generateVerificationToken();
  const verifyUrl = `${frontendUrl}/verify?token=${token}&email=${user.email}`;

  await sendEmail({
    to: user.email,
    subject: "Verify your email",
    html: `
      <h2>Welcome, ${user.name} 🎉</h2>
      <p>Click the link below to verify your email:</p>
      <a href="${verifyUrl}" target="_blank">Verify Email</a>
      <p>Expires in 24 hours</p>
    `,
  });

  return token;
}

module.exports = { generateVerificationToken, sendVerificationEmail };
