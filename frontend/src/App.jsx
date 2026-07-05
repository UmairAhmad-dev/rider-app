import React, { useState } from 'react';
import Welcome from './pages/Signup/Welcome';
import SignupContainer from './pages/Signup/SignupContainer';
import Login from './pages/Signup/Login';
import DashboardStatus from './pages/Signup/DashboardStatus';

export default function App() {
  const [activeView, setActiveView] = useState('welcome'); // 'welcome', 'signup', 'login', 'dashboard_pending', 'dashboard_approved'
  const [sessionUser, setSessionUser] = useState(null);

  const handleLoginResponse = (userPayload) => {
    setSessionUser(userPayload);
    if (userPayload.status === 'pending') {
      setActiveView('dashboard_pending');
    } else {
      setActiveView('dashboard_approved');
    }
  };

  const handleLogout = () => {
    setSessionUser(null);
    setActiveView('welcome');
  };

  switch (activeView) {
    case 'welcome':
      return <Welcome onNavigate={setActiveView} />;
      
    case 'login':
      return <Login onNavigate={setActiveView} onLoginSuccess={handleLoginResponse} />;
      
    case 'dashboard_pending':
      return <DashboardStatus user={sessionUser} onLogout={handleLogout} />;
      
    case 'dashboard_approved':
      return (
        <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-8">
          <div className="w-full max-w-md bg-white p-6 shadow-2xl rounded-2xl text-center space-y-4">
            <h3 className="text-xl font-bold text-green-600">✓ Active Rider Dashboard</h3>
            <p className="text-xs text-slate-500">Welcome, {sessionUser?.name}! Your account is fully verified. Map orders will render here.</p>
            <button onClick={handleLogout} className="text-xs font-bold text-red-500 hover:underline">Log Out</button>
          </div>
        </div>
      );
      
    case 'signup':
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
          <div className="absolute top-0 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="w-full max-w-xl text-center mb-6 z-10">
            <h2 className="text-3xl font-black text-white tracking-tight">Rider Onboarding Portal</h2>
            <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full inline-block">
              Become a Fleet Partner
            </div>
          </div>

          <div className="w-full max-w-xl bg-white shadow-2xl rounded-3xl border border-slate-200 relative z-10 overflow-hidden">
            <div className="bg-slate-50 px-6 py-2 border-b border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">New Registration Application</span>
              <button type="button" onClick={() => setActiveView('welcome')} className="text-blue-600 font-bold hover:underline">Exit Wizard</button>
            </div>
            
            <div className="p-6 sm:p-8">
              <SignupContainer />
            </div>
          </div>
        </div>
      );
      
    default:
      return <Welcome onNavigate={setActiveView} />;
  }
}