import React from 'react';
import { Clock, ShieldCheck, FileSearch, HelpCircle, LogOut } from 'lucide-react';

export default function DashboardStatus({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="w-full max-w-xl bg-white p-8 shadow-2xl rounded-3xl border border-slate-200">
        
        {/* Profile Status Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 text-amber-500 border border-amber-200 mb-4 animate-pulse">
            <Clock className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Application Under Review</h2>
          <p className="text-sm text-slate-500 mt-1">Hello {user.name || 'Rider'}, your documents are currently undergoing administrative verification.</p>
        </div>

        {/* Dynamic Verification Pipeline Tracker */}
        <div className="space-y-6 max-w-sm mx-auto my-6">
          {/* Step 1 */}
          <div className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm shadow-green-500/20">✓</div>
            <div>
              <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">Step 1: Account Verification</h4>
              <p className="text-xs text-slate-400 font-medium">Email identity confirmed successfully.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4 items-start relative">
            {/* Visual connector bar */}
            <div className="absolute top-[-24px] left-[11px] w-0.5 h-6 bg-green-500"></div>
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0 animate-pulse shadow-sm shadow-blue-500/20">2</div>
            <div>
              <h4 className="text-xs font-bold uppercase text-blue-600 tracking-wider">Step 2: Document Inspection</h4>
              <p className="text-xs text-slate-500 font-medium">Admin panels are scrutinizing uploaded CNIC, license cards, and bike books.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4 items-start relative">
            <div className="absolute top-[-24px] left-[11px] w-0.5 h-6 bg-slate-200"></div>
            <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 border border-slate-200 flex items-center justify-center text-xs font-bold shrink-0">3</div>
            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Step 3: Security Fee Check</h4>
              <p className="text-xs text-slate-400 font-medium">Validating transaction slip reference numbers.</p>
            </div>
          </div>
        </div>

        {/* Information box */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-600 flex items-start gap-3 mt-8">
          <ShieldCheck className="h-5 w-5 text-slate-400 shrink-0" />
          <p className="leading-relaxed">
            Standard onboarding inspections usually conclude within <strong>24 to 48 hours</strong>. Once verified, logging back in will take you directly to your active rider operations board.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
          <a href="#" className="flex items-center gap-1 font-bold text-blue-600 hover:underline">
            <HelpCircle className="h-3.5 w-3.5" /> Support Hotlines
          </a>
          <button 
            type="button" 
            onClick={onLogout}
            className="flex items-center gap-1 font-bold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 transition"
          >
            <LogOut className="h-3.5 w-3.5" /> Disconnect Portal
          </button>
        </div>

      </div>
    </div>
  );
}