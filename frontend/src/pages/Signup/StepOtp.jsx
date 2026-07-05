import React, { useState } from 'react';
import { Mail, ArrowRight, RefreshCw } from 'lucide-react';
import API from '../../api/axios'; // Import our new secure Axios client

export default function StepOtp({ formData, updateFields, onNext }) {
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    
    try {
      // 🚀 Hit the live SMTP dispatcher endpoint on your backend
      const response = await API.post('/auth/send-otp', { email: formData.email });
      if (response.data.success) {
        setOtpSent(true);
      }
    } catch (err) {
      // Extracts real network errors or validation problems directly
      setError(err.response?.data?.message || 'Failed to send OTP code. Please verify configurations.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = [...otpCode];
    // Keep only the last character typed to handle overwrite gracefully
    newOtp[index] = value.substring(value.length - 1);
    setOtpCode(newOtp);

    // Auto-focus the next grid box
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otpCode[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
        // Clear previous box on backspace tracking flow
        const newOtp = [...otpCode];
        newOtp[index - 1] = '';
        setOtpCode(newOtp);
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const fullOtp = otpCode.join('');
    if (fullOtp.length < 4) {
      setError('Please fill out all 4 OTP slots.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      // 🚀 Hit the backend validator to check code expiration and accuracy
      const response = await API.post('/auth/verify-otp', {
        email: formData.email,
        otp: fullOtp
      });

      if (response.data.success) {
        updateFields({ otp: fullOtp });
        onNext(); // Advance the multi-step form to personal configurations
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid code matching profile. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Email Identity Verification</h3>
        <p className="text-sm text-slate-500 mt-1">
          {!otpSent 
            ? "Provide your email to receive a secure authorization code." 
            : `Enter the 4-digit code sent to ${formData.email}`}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 font-medium">
          {error}
        </div>
      )}

      {!otpSent ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Email Address</label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="email"
                required
                value={formData.email || ''}
                onChange={(e) => updateFields({ email: e.target.value })}
                className="block w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300"
                placeholder="rider@deliveryapp.com"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-md shadow-blue-500/10 disabled:opacity-50 cursor-pointer"
          >
            {loading && <RefreshCw className="animate-spin h-4 w-4 mr-2" />}
            Send OTP Code <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-6">
          <div className="flex justify-center gap-4 my-2">
            {otpCode.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                pattern="\d*"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="w-12 h-12 text-center text-xl font-bold border border-slate-300 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-sm"
              />
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-bold text-white bg-green-600 hover:bg-green-700 transition disabled:opacity-50 cursor-pointer shadow-md shadow-green-500/10"
            >
              {loading && <RefreshCw className="animate-spin h-4 w-4 mr-2" />}
              Verify Code & Continue
            </button>
            <button 
              type="button" 
              onClick={() => { setOtpSent(false); setOtpCode(['','','','']); setError(''); }} 
              className="text-xs font-bold text-blue-600 hover:underline text-center cursor-pointer"
            >
              Edit Email Address
            </button>
          </div>
        </form>
      )}
    </div>
  );
}