import 'dotenv/config';
import transporter from "./config/email.js";

const sendTestMail = async () => {
  try {
    // 🔍 Debug check (very important)
    console.log("EMAIL:", process.env.EMAIL);
    console.log("PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

    // ❌ Stop if credentials missing
    if (!process.env.EMAIL || !process.env.EMAIL_PASS) {
      throw new Error("Email credentials are missing in .env");
    }

    // 📩 Send test email
    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.EMAIL, // send to yourself
      subject: "Test Email ✅",
      text: "Your email setup is working successfully 🎉",
    });

    console.log("✅ Email sent successfully!");
    console.log("Response:", info.response);

  } catch (error) {
    console.log("❌ Error sending email:");
    console.log(error.message);
  }
};

sendTestMail();