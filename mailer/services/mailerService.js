import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || "smtp.hostinger.com",
  port: process.env.MAIL_PORT ? parseInt(process.env.MAIL_PORT) : 465,
  secure: process.env.MAIL_ENCRYPTION === "SSL", // true for 465, false for 587
  auth: {
    user: process.env.MAIL_USERNAME || "no-reply@crestvillas.com",
    pass: process.env.MAIL_PASSWORD || "YOUR_PASSWORD",
  },
});

const sendMail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME || "Crestvillas LLC"}" <${
        process.env.MAIL_FROM_ADDRESS || "no-reply@crestvillas.com"
      }>`,
      to,
      subject,
      text,
      html, // optional HTML version
    });
    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

export { sendMail };
