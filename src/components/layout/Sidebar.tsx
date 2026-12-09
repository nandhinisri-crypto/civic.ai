import React from 'react';
import { 
  LayoutDashboard, 
  FolderArchive, 
  FileText, 
  Search, 
  ShieldAlert, 
  Mail, 
  Settings, 
  HelpCircle, 
  LogOut,
  Building2,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavigationPage } from '../../types';

interface NavItem {
  id: NavigationPage;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export const Sidebar: React.FC = () => {
  const { 
    activePage, 
    setActivePage, 
    logout, 
    requests, 
    redactions, 
    openSettingsModal, 
    openHelpModal, 
    openProfileModal,
    isMobileSidebarOpen,
    closeMobileSidebar
  } = useApp();

  const pendingReviewCount = redactions.filter(r => r.status === 'Pending').length;
  const activeRequestsCount = requests.filter(r => r.status === 'Processing' || r.status === 'Review Required').length;

  const navItems: NavItem[] = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: <LayoutDashboard className="w-5 h-5" /> 
    },
    { 
      id: 'records', 
      label: 'Public Records', 
      icon: <FolderArchive className="w-5 h-5" /> 
    },
    { 
      id: 'requests', 
      label: 'Requests', 
      icon: <FileText className="w-5 h-5" />,
      badge: activeRequestsCount > 0 ? activeRequestsCount : undefined
    },
    { 
      id: 'ai-search', 
      label: 'AI Search', 
      icon: <Search className="w-5 h-5 text-indigo-400" /> 
    },
    { 
      id: 'redaction', 
      label: 'Redaction Review', 
      icon: <ShieldAlert className="w-5 h-5" />,
      badge: pendingReviewCount > 0 ? pendingReviewCount : undefined
    },
    { 
      id: 'responses', 
      label: 'Response Letters', 
      icon: <Mail className="w-5 h-5" /> 
    },
  ];

  const handleNavClick = (page: NavigationPage) => {
    setActivePage(page);
    closeMobileSidebar();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-900/40 border border-blue-400/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-white tracking-wide">CIVIC AI</span>
                <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" /> AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-tight">
                Intelligent Public Records
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-4 px-3 overflow-y-auto space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Main Navigation
          </div>

          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group select-none
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30 font-semibold' 
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : item.id === 'redaction'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="p-3 border-t border-slate-800/80 space-y-1 bg-slate-900/90">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            System & User
          </div>

          <button
            onClick={openSettingsModal}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>Settings</span>
          </button>

          <button
            onClick={openHelpModal}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>Help & Compliance</span>
          </button>

          {/* User Profile Footer */}
          <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between px-2 py-1.5">
            <button
              onClick={openProfileModal}
              className="flex items-center gap-2.5 text-left hover:bg-slate-800 p-1.5 rounded-lg flex-1 mr-1 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-700 border border-blue-400/40 flex items-center justify-center text-white text-xs font-bold shadow-2xs">
                CC
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-100 truncate">City Clerk</p>
                <p className="text-[10px] text-slate-400 truncate">admin@citygov.org</p>
              </div>
            </button>

            <button
              onClick={logout}
              title="Sign Out"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
