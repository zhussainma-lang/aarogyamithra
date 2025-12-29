
import React from 'react';

interface NavigationProps {
  currentTab: string;
  setTab: (tab: string) => void;
  userRole: 'patient' | 'admin';
}

const Navigation: React.FC<NavigationProps> = ({ currentTab, setTab, userRole }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setTab('home')}>
            <div className="bg-emerald-600 text-white p-2 rounded-lg">
              <i className="fas fa-hand-holding-medical"></i>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Aarogya <span className="text-emerald-600">Mitra</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setTab('home')}
              className={`${currentTab === 'home' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-600 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
            >
              Home
            </button>
            <button 
              onClick={() => setTab('search')}
              className={`${currentTab === 'search' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-600 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
            >
              Find Hospitals
            </button>
            <button 
              onClick={() => setTab('dashboard')}
              className={`${currentTab === 'dashboard' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-600 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setTab('concierge')}
              className={`${currentTab === 'concierge' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-600 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
            >
              Concierge
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs text-slate-500 uppercase font-semibold">Emergency</span>
              <a href="tel:108" className="text-rose-600 font-bold">108 / 104</a>
            </div>
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
