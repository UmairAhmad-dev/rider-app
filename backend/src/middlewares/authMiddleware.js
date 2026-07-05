import jwt from 'jsonwebtoken';
import Rider from '../models/Rider.js';

// Token generation helper utility
export const generateTokenAndSetCookie = (res, riderId) => {
  const token = jwt.sign({ id: riderId }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

  // Secure cookie parameters blocking XSS & data sniffing vectors
  res.cookie('token', token, {
    httpOnly: true, // Prevents JavaScript client-side reading
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict', // Mitigates CSRF exploits completely
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 Days active life cycle
  });
};

// Route Guard Protection interceptor
export const protectRider = async (req, res, next) => {
  let token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Authorization Denied: No session token detected.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.rider = await Rider.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Authorization Failure: Invalid session key.' });
  }
};