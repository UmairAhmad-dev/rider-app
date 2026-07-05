import React, { useState } from 'react';
import { User, Eye, EyeOff, ArrowLeft, ArrowRight, Upload } from 'lucide-react';

export default function StepPersonal({ formData, updateFields, onNext, onBack }) {
  const [showPass, setShowPass] = useState(false);
  const [preview, setPreview] = useState(formData.profileImage ? URL.createObjectURL(formData.profileImage) : null);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      updateFields({ profileImage: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contactNo || !formData.password || !formData.age) {
      setError('Please complete all fields.');
      return;
    }
    if (parseInt(formData.age, 10) < 18) {
      setError('You must be 18 years or older to sign up as a delivery rider.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Personal Account Details</h3>
        <p className="text-sm text-slate-500">Provide basic identification parameters and your profile picture.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      {/* Profile Pic Upload Section */}
      <div className="flex flex-col items-center justify-center border border-dashed border-slate-200 rounded-xl p-4 bg-slate-50">
        {preview ? (
          <img src={preview} alt="Profile snapshot" className="w-20 h-20 rounded-full object-cover border border-slate-200 shadow mb-2" />
        ) : (
          <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center mb-2 text-slate-400">
            <User className="h-8 w-8" />
          </div>
        )}
        <label className="cursor-pointer text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-white px-2.5 py-1 rounded border shadow-sm">
          <Upload className="h-3 w-3" /> Select Picture
          <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Full Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => updateFields({ name: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Contact Number</label>
          <input
            type="tel"
            required
            value={formData.contactNo}
            onChange={(e) => updateFields({ contactNo: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="03001234567"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Password</label>
          <div className="relative mt-1">
            <input
              type={showPass ? "text" : "password"}
              required
              value={formData.password}
              onChange={(e) => updateFields({ password: e.target.value })}
              className="block w-full border border-slate-300 rounded-lg pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Age</label>
          <input
            type="number"
            required
            value={formData.age}
            onChange={(e) => updateFields({ age: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="22"
          />
        </div>
      </div>

      <hr className="border-slate-100" />
      
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Emergency Contact Person</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={formData.emergencyContactName}
            onChange={(e) => updateFields({ emergencyContactName: e.target.value })}
            className="block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Contact Name"
          />
          <input
            type="tel"
            value={formData.emergencyContactNo}
            onChange={(e) => updateFields({ emergencyContactNo: e.target.value })}
            className="block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Emergency Contact Phone"
          />
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <button type="button" onClick={onBack} className="flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </button>
        <button type="submit" className="flex items-center justify-center py-2 px-5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-100 transition">
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>
    </form>
  );
}