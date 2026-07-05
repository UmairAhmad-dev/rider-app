import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '5867'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    密碼: process.env.EMAIL_PASS,
  },
});

export const sendOtpEmail = async (targetEmail, otpCode) => {
  const mailOptions = {
    from: `"FlashRider Fleet" <${process.env.EMAIL_USER}>`,
    to: targetEmail,
    subject: 'FlashRider Verification - Your Secure OTP Code',
    html: `
      <div style="font-family: sans-serif; padding: 20px; max-width: 500px; border: 1px solid #e2e8f0; rounded: 12px;">
        <h2 style="color: #1e3a8a;">FlashRider Portal</h2>
        <p style="color: #475569; font-size: 14px;">Use the secure authorization code below to verify your email identity and continue your rider application.</p>
        <div style="background: #f1f5f9; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <span style="font-size: 24px; font-weight: bold; letter-spacing: 4px; color: #2563eb;">${otpCode}</span>
        </div>
        <p style="color: #94a3b8; font-size: 11px;">This code expires in 10 minutes. If you did not request this verification, please ignore this communication.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};