import express from 'express';
import { 
  registerRider, 
  loginRider, 
  logoutRider, 
  sendVerificationOtp, 
  verifyOtpToken 
} from '../controllers/authController.js';
import { uploadFields } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// ✉️ OTP Verification
router.post('/send-otp', sendVerificationOtp);
router.post('/verify-otp', verifyOtpToken);

// 🔐 Authentication
router.post('/register', uploadFields, registerRider);
router.post('/login', loginRider);
router.post('/logout', logoutRider);

export default router;