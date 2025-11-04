const nodemailer = require("nodemailer");

// Create a transporter (email sender) only if SMTP is configured
function createTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("⚠️  SMTP not configured - emails will be simulated");
    return null;
  }

  try {
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } catch (err) {
    console.error("❌ Error creating email transporter:", err.message);
    return null;
  }
}

// Function to send emails
async function sendEmail({ to, subject, html }) {
  const transporter = createTransporter();

  if (!transporter) {
    console.log(`📧 [SIMULATED] Email would be sent to: ${to}`);
    console.log(`   Subject: ${subject}`);
    return; // Don't throw error, just skip sending
  }

  try {
    const info = await transporter.sendMail({
      from: `"K-12 EduTech" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log("📧 Email sent successfully:", info.messageId);
  } catch (err) {
    console.error("❌ Email sending error:", err.message);
    // Don't throw - just log the error
  }
}

module.exports = { sendEmail };
