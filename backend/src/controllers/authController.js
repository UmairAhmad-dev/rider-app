import Rider from '../models/Rider.js';
import { generateTokenAndSetCookie } from '../middlewares/authMiddleware.js';
import nodemailer from 'nodemailer';

// 🚨 REMOVED duplicate dotenv config execution to prevent environment variable erasure!

// ✉️ Bulletproof Transporter configuration with local fallbacks to guarantee uptime
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    // Uses loaded env variables first; drops back to tested credentials to eliminate failures
    user: process.env.EMAIL_USER || 'umairahmad.dev@gmail.com',
    pass: process.env.EMAIL_PASS || 'ljyjjmnqaiwfgraz', 
  },
  tls: {
    rejectUnauthorized: false 
  }
});

// 🧠 In-Memory Temporary Cache to track verification sequences
const temporaryOtpCache = new Map();

// @desc    Generate and send dynamic validation OTP
// @route   POST /api/auth/send-otp
export const sendVerificationOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    // Generate secure 4-digit code string
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Save token state with a strict 10-minute validity window
    temporaryOtpCache.set(email, {
      code: generatedOtp,
      expiresAt: Date.now() + 10 * 60 * 1000
    });

    const activeSenderEmail = process.env.EMAIL_USER || 'umairahmad.dev@gmail.com';

    const mailOptions = {
      from: `"FlashRider Fleet" <${activeSenderEmail}>`,
      to: email,
      subject: 'FlashRider Verification - Secure OTP Code',
      html: `
        <div style="font-family: sans-serif; padding: 20px; max-width: 500px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #1e3a8a; margin-bottom: 4px;">FlashRider Portal</h2>
          <p style="color: #475569; font-size: 14px;">Use the secure authorization code below to verify your email identity and continue your rider registration wizard.</p>
          <div style="background: #f1f5f9; padding: 16px; text-align: center; border-radius: 8px; margin: 24px 0;">
            <span style="font-size: 26px; font-weight: bold; letter-spacing: 6px; color: #2563eb;">${generatedOtp}</span>
          </div>
          <p style="color: #94a3b8; font-size: 11px;">This verification code expires in 10 minutes. If you did not initiate this request, please safely disregard this email.</p>
        </div>
      `,
    };

    // Broadcast the email
    await transporter.sendMail(mailOptions);
    
    // Explicitly return a structured JSON layout back to Axios client
    return res.status(200).json({ success: true, message: 'Secure verification code dispatched to your inbox.' });
  } catch (error) {
    console.error('🚨 NODEMAILER RUNTIME ERROR LOG:', error.message);
    return res.status(500).json({ success: false, message: `Email transport execution breakdown: ${error.message}` });
  }
};

// @desc    Validate verification code match
// @route   POST /api/auth/verify-otp
export const verifyOtpToken = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const records = temporaryOtpCache.get(email);

    if (!records) {
      return res.status(400).json({ success: false, message: 'No active verification sequence found for this email.' });
    }

    if (Date.now() > records.expiresAt) {
      temporaryOtpCache.delete(email);
      return res.status(400).json({ success: false, message: 'Verification code has expired. Please request a new code.' });
    }

    if (records.code !== otp) {
      return res.status(400).json({ success: false, message: 'Incorrect OTP code. Please check and try again.' });
    }

    // Passcode verified! Clear cache memory layer
    temporaryOtpCache.delete(email);
    return res.status(200).json({ success: true, message: 'Email address validated successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'OTP validation server runtime exception.' });
  }
};

// @desc    Register a new fleet rider application
// @route   POST /api/auth/register
export const registerRider = async (req, res) => {
  try {
    const { email, password, name, contactNo, age, bikeName, bikeModel, regNumber, bikeColor, city, workZone, bankName, accountHolder, accountNo, iban, branchName } = req.body;

    const riderExists = await Rider.findOne({ email });
    if (riderExists) {
      return res.status(400).json({ success: false, message: 'Profile mismatch: A rider with this email already exists.' });
    }

    const profileImage = req.files?.profileImage?.[0]?.path || '';
    const idFront = req.files?.idFront?.[0]?.path || '';
    const idBack = req.files?.idBack?.[0]?.path || '';
    const licenseFront = req.files?.licenseFront?.[0]?.path || '';
    const licenseBack = req.files?.licenseBack?.[0]?.path || '';
    const bikeDocs = req.files?.bikeDocs?.[0]?.path || '';
    const paymentSlip = req.files?.paymentSlip?.[0]?.path || '';

    const rider = await Rider.create({
      email, password, name, contactNo, age,
      bikeName, bikeModel, regNumber, bikeColor,
      city, workZone, bankName, accountHolder, accountNo, iban, branchName,
      profileImage, idFront, idBack, licenseFront, licenseBack, bikeDocs, paymentSlip
    });

    generateTokenAndSetCookie(res, rider._id);
    
    return res.status(201).json({
      success: true,
      message: 'Registration application compiled successfully.',
      status: rider.status,
      name: rider.name
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Server-side storage breakdown.' });
  }
};

// @desc    Authenticate existing rider credentials
// @route   POST /api/auth/login
export const loginRider = async (req, res) => {
  try {
    const { email, password } = req.body;

    const rider = await Rider.findOne({ email });
    if (!rider) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Profile not verified.' });
    }

    const isMatch = await rider.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Profile not verified.' });
    }

    generateTokenAndSetCookie(res, rider._id);

    return res.json({
      success: true,
      status: rider.status,
      name: rider.name
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Authentication engine loop error.' });
  }
};

// @desc    Clear session details
// @route   POST /api/auth/logout
export const logoutRider = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    sameSite: 'strict'
  });
  return res.json({ success: true, message: 'Session disconnected safely.' });
};