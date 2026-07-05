import React, { useState } from 'react';
import { Mail, Phone, Lock, Eye, EyeOff, LogIn, ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import API from '../../api/axios'; // Import your secure Axios instance

export default function Login({ onNavigate, onLoginSuccess }) {
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'phone'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError('Please fill out all fields.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      // 🚀 Fire the authentic credential checking endpoint live
      const response = await API.post('/auth/login', {
        email: identifier, // Securely handles credential string mapping
        password: password
      });

      if (response.data.success) {
        // Dispatches structural payload attributes directly back to main router state
        onLoginSuccess({
          status: response.data.status, // 'pending', 'approved', or 'rejected'
          name: response.data.name
        });
      }
    } catch (err) {
      // Catches and exposes backend error validation alerts gracefully
      setError(err.response?.data?.message || 'Authentication error. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="w-full max-w-md bg-white py-8 px-6 shadow-2xl rounded-3xl border border-slate-200 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Welcome Back</h3>
          <p className="text-xs text-slate-500 font-medium mt-1">Enter your credentials to access the rider dashboard.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2 mb-4">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Toggle Login Method */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setLoginMethod('email'); setIdentifier(''); setError(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${loginMethod === 'email' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Email Address
          </button>
          <button
            type="button"
            onClick={() => { setLoginMethod('phone'); setIdentifier(''); setError(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${loginMethod === 'phone' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Phone Number
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Identifier Input */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">
              {loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                {loginMethod === 'email' ? <Mail className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
              </div>
              <input
                type={loginMethod === 'email' ? 'email' : 'tel'}
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder={loginMethod === 'email' ? 'rider@delivery.com' : '03001234567'}
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="flex justify-between items-center">
              <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Password</label>
              <a href="#" className="text-[11px] font-bold text-blue-600 hover:underline">Forgot?</a>
            </div>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-10 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me Option */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center text-xs font-semibold text-slate-600 cursor-pointer">
              <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 mr-2 h-4 w-4 border-slate-300" />
              Keep me logged in
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/10 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? <RefreshCw className="animate-spin h-4 w-4 mr-2" /> : <LogIn className="h-4 w-4" />}
            Sign In to Fleet Panel
          </button>
        </form>

        {/* Back control */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-center">
          <button 
            type="button" 
            onClick={() => onNavigate('welcome')} 
            className="flex items-center text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
          >
            <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Welcome Screen
          </button>
        </div>

      </div>
    </div>
  );
}