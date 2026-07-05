import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, ArrowRight, Upload, FileText } from 'lucide-react';

export default function StepDocuments({ formData, updateFields, onNext, onBack }) {
  const [error, setError] = useState('');

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      updateFields({ [fieldName]: file });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.idFront || !formData.idBack || !formData.licenseFront || !formData.licenseBack) {
      setError('Please upload all required identity and license documents.');
      return;
    }
    setError('');
    onNext();
  };

  const renderUploadBox = (label, fieldName, fileObject) => (
    <div className="flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-4 items-center justify-center transition-all hover:bg-slate-100/50">
      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{label}</span>
      {fileObject ? (
        <div className="relative w-full h-28 bg-white border border-slate-100 rounded-lg overflow-hidden flex items-center justify-center">
          <img src={URL.createObjectURL(fileObject)} alt={label} className="w-full h-full object-cover" />
          <div className="absolute bottom-1 right-1 bg-green-600 text-white p-1 rounded-full shadow">
            <ShieldCheck className="h-4 w-4" />
          </div>
        </div>
      ) : (
        <div className="w-full h-28 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-slate-400 gap-1">
          <FileText className="h-8 w-8 text-slate-400" />
          <span className="text-[11px] font-medium">No file selected</span>
        </div>
      )}
      <label className="mt-3 cursor-pointer inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-md transition">
        <Upload className="h-3 w-3" /> Select Image
        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, fieldName)} />
      </label>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Document Verification</h3>
        <p className="text-sm text-slate-500">Upload clear pictures of your ID Card and Valid Driving License.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">National ID Card (CNIC)</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {renderUploadBox("ID Card Front Side", "idFront", formData.idFront)}
          {renderUploadBox("ID Card Back Side", "idBack", formData.idBack)}
        </div>

        <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider pt-2">Driving License</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {renderUploadBox("License Front Side", "licenseFront", formData.licenseFront)}
          {renderUploadBox("License Back Side", "licenseBack", formData.licenseBack)}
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