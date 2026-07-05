import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Bike, FilePlus } from 'lucide-react';

export default function StepVehicle({ formData, updateFields, onNext, onBack }) {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.bikeName || !formData.bikeModel || !formData.regNumber || !formData.city || !formData.workZone) {
      setError('Please provide all vehicle configuration details and operational areas.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Vehicle & Working Area</h3>
        <p className="text-sm text-slate-500">Provide details about your vehicle and select where you wish to fulfill orders.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Bike Model / Name</label>
          <input
            type="text"
            required
            value={formData.bikeName}
            onChange={(e) => updateFields({ bikeName: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Honda CD 70 / Yamaha YBR"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Model Year</label>
          <input
            type="number"
            required
            value={formData.bikeModel}
            onChange={(e) => updateFields({ bikeModel: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="2024"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Bike Registration Plate Number</label>
          <input
            type="text"
            required
            value={formData.regNumber}
            onChange={(e) => updateFields({ regNumber: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="LEO-1234"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Vehicle Color</label>
          <input
            type="text"
            value={formData.bikeColor}
            onChange={(e) => updateFields({ bikeColor: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Red / Black"
          />
        </div>
      </div>

      <hr className="border-slate-100" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Operating City</label>
          <select
            value={formData.city}
            onChange={(e) => updateFields({ city: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select City</option>
            <option value="islamabad">Islamabad</option>
            <option value="karachi">Karachi</option>
            <option value="lahore">Lahore</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Preferred Operational Sector/Zone</label>
          <select
            value={formData.workZone}
            onChange={(e) => updateFields({ workZone: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Working Zone</option>
            <option value="zone-alpha">Sector Alpha (Downtown)</option>
            <option value="zone-bravo">Sector Bravo (Commercial Hub)</option>
            <option value="zone-charlie">Sector Charlie (Suburbs)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-4">
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Bike Registration Book / Document Image</span>
        <label className="mt-2 cursor-pointer border border-dashed border-slate-300 rounded-lg bg-white p-4 flex flex-col items-center justify-center text-xs text-blue-600 font-semibold gap-1 hover:bg-slate-50 transition">
          <FilePlus className="h-5 w-5 text-slate-400" />
          {formData.bikeDocs ? <span className="text-green-600 font-bold">{formData.bikeDocs.name}</span> : <span>Upload Scan Document</span>}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => updateFields({ bikeDocs: e.target.files[0] })} />
        </label>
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