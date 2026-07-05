import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Upload, AlertCircle, RefreshCw } from 'lucide-react';
import API from '../../api/axios'; // Import our new secure Axios instance

export default function StepPayment({ formData, updateFields, onBack }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [mockAccount] = useState(() => Math.floor(1000000000 + Math.random() * 9000000000));

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (!formData.paymentSlip) {
      setError('Please upload the transaction payment receipt/screenshot.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      // 🚀 Create modern multipart payload required for binary files
      const payload = new FormData();
      
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== '') {
          payload.append(key, formData[key]);
        }
      });

      // Send post request straight to our backend endpoint
      const response = await API.post('/auth/register', payload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        console.log('Registration Payload Saved in MongoDB Successfully.');
        setSuccess(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Submission error. Please verify input data formatting.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8 space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 mb-2">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h3 className="text-2xl font-black text-slate-900">Application Submitted!</h3>
        <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
          Your profile setup is complete. Admin operators will inspect your documentation cards and verify the security receipt slip within 24 to 48 hours.
        </p>
        <div className="pt-4">
          <button 
            type="button"
            onClick={() => window.location.reload()}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2 rounded-lg transition"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleFinalSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Security Fee Deposit</h3>
        <p className="text-sm text-slate-500">To complete activation, submit the standard profile security fee.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="bg-slate-900 text-white rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Amount Due</span>
          <span className="text-xl font-black text-amber-400">Rs. 2,500</span>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-slate-400">Deposit Bank:</span><span className="font-semibold">Corporate Capital Bank</span></div>
          <div className="flex justify-between"><span className="text-slate-400">Account Title:</span><span className="font-semibold">Logistics Fleet Management</span></div>
          <div className="flex justify-between"><span className="text-slate-400">Account Number:</span><span className="font-mono font-bold text-amber-300">{mockAccount}</span></div>
        </div>
      </div>

      <div className="flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-4">
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Upload Payment Receipt Proof</span>
        <label className="cursor-pointer border border-dashed border-slate-300 bg-white rounded-lg p-5 flex flex-col items-center justify-center text-xs text-blue-600 font-bold gap-1 transition hover:bg-slate-50">
          <Upload className="h-5 w-5 text-slate-400" />
          {formData.paymentSlip ? <span className="text-green-600 font-bold">{formData.paymentSlip.name}</span> : <span>Upload Transaction Image/Slip</span>}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => updateFields({ paymentSlip: e.target.files[0] })} />
        </label>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <button type="button" disabled={loading} onClick={onBack} className="flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900 transition disabled:opacity-50">
          ArrowLeft Back
        </button>
        <button type="submit" disabled={loading} className="flex items-center justify-center py-2.5 px-6 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-md shadow-green-100 transition disabled:opacity-50">
          {loading && <RefreshCw className="animate-spin h-4 w-4 mr-2" />}
          Submit Registration Application
        </button>
      </div>
    </form>
  );
}