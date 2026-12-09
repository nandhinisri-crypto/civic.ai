import React, { useState } from 'react';
import { Search, Menu, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NotificationCenter } from '../common/NotificationCenter';

export const Header: React.FC = () => {
  const { activePage, toggleMobileSidebar, openProfileModal, setActivePage } = useApp();
  const [globalSearch, setGlobalSearch] = useState('');

  const pageTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Overview of municipal requests and records activity',
    },
    records: {
      title: 'Public Records',
      subtitle: 'Upload, organize, and manage government records',
    },
    requests: {
      title: 'Requests Management',
      subtitle: 'Track and process public records FOIA requests',
    },
    'ai-search': {
      title: 'AI Records Search',
      subtitle: 'Semantic natural language discovery across municipal archives',
    },
    redaction: {
      title: 'Redaction Review',
      subtitle: 'Review AI-flagged sensitive PII before disclosure',
    },
    responses: {
      title: 'Response Letters',
      subtitle: 'Draft and issue formal municipal response letters',
    },
  };

  const currentInfo = pageTitles[activePage] || {
    title: 'CIVIC AI',
    subtitle: 'Intelligent Public Records Management',
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      setActivePage('ai-search');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 shadow-2xs">
      <div className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Left Section: Mobile Menu & Page Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobileSidebar}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden focus:outline-none"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-tight">
              {currentInfo.title}
            </h1>
            <p className="hidden sm:block text-xs text-slate-500 font-medium">
              {currentInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right Section: Global Search, Security Badge, Notifications & Profile */}
        <div className="flex items-center gap-3">
          {/* Global Search Box */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-64 lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search records, requests, keywords..."
              className="w-full text-xs bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-800 pl-9 pr-8 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all placeholder:text-slate-400"
            />
            {globalSearch && (
              <button
                type="button"
                onClick={() => setGlobalSearch('')}
                className="absolute right-2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </form>

          {/* System Security Pill */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure Portal</span>
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* Notification Center */}
          <NotificationCenter />

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* User Profile Quick Access */}
          <button
            onClick={openProfileModal}
            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-slate-100 transition-colors text-left focus:outline-none"
            aria-label="User profile"
          >
            <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xs shadow-2xs border border-blue-900/30">
              CC
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-slate-800 leading-tight">City Clerk</p>
              <p className="text-[10px] text-slate-500">Municipal Admin</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
