import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CreditCard } from 'lucide-react';

export default function StepBank({ formData, updateFields, onNext, onBack }) {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.bankName || !formData.accountHolder || !formData.accountNo || !formData.iban) {
      setError('Please populate bank routing entries completely for payroll activation.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-900">Payout Account Configurations</h3>
        <p className="text-sm text-slate-500">Provide details of the bank account where you wish to receive weekly delivery payouts.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Bank Name</label>
          <select
            value={formData.bankName}
            onChange={(e) => updateFields({ bankName: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Bank</option>
            <option value="hbl">Habib Bank Limited (HBL)</option>
            <option value="alfalah">Bank Alfalah</option>
            <option value="mcb">Muslim Commercial Bank (MCB)</option>
            <option value="easypaisa">Easypaisa Wallet</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Account Holder Name</label>
          <input
            type="text"
            required
            value={formData.accountHolder}
            onChange={(e) => updateFields({ accountHolder: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="John Doe"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Account Number</label>
            <input
              type="text"
              required
              value={formData.accountNo}
              onChange={(e) => updateFields({ accountNo: e.target.value })}
              className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="00123456789012"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">Branch Code / Name</label>
            <input
              type="text"
              value={formData.branchName}
              onChange={(e) => updateFields({ branchName: e.target.value })}
              className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Main Corporate Branch"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider">IBAN Number</label>
          <input
            type="text"
            required
            value={formData.iban}
            onChange={(e) => updateFields({ iban: e.target.value })}
            className="mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="PK00ALFA00001234567890"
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