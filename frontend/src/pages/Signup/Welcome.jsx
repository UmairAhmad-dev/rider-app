import React from 'react';
import { Bike, LogIn, UserPlus, ArrowRight } from 'lucide-react';

export default function Welcome({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Visual Decorative Accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl py-10 px-8 shadow-2xl rounded-3xl border border-white/10 text-center relative z-10">
        
        {/* Animated Brand App Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-xl shadow-blue-500/20 mb-6 transition-transform hover:scale-105 duration-300">
          <Bike className="h-10 w-10 animate-pulse" />
        </div>

        <h1 className="text-4xl font-black text-white tracking-tight mb-2">
          Flash<span className="text-blue-500">Rider</span>
        </h1>
        <p className="text-sm text-slate-400 font-medium max-w-xs mx-auto mb-8 leading-relaxed">
          Join the elite logistics fleet. Earn on your own schedule with lightning fast weekly payouts.
        </p>

        {/* Action Button Controls */}
        <div className="space-y-4">
          <button 
            onClick={() => onNavigate('signup')}
            className="w-full flex justify-center items-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-500/40 active:scale-[0.99] transition-all duration-200 group"
          >
            <UserPlus className="h-4 w-4" />
            Register as a Rider
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button 
            onClick={() => onNavigate('login')}
            className="w-full flex justify-center items-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 active:scale-[0.99] transition-all duration-200"
          >
            <LogIn className="h-4 w-4 text-slate-400" />
            Rider Portal Login
          </button>
        </div>

        {/* Footer info note */}
       {/*} <div className="mt-8 pt-6 border-t border-white/5 text-[11px] text-slate-500 font-medium">
          Powered by CivicCare Enterprise Infrastructure
        </div>*/}
      </div>
    </div>
  );
}