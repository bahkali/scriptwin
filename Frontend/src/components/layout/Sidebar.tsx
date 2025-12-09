'use client';

import { DashboardView } from '@/types';

interface SidebarProps {
  currentView: DashboardView;
  onViewChange: (view: DashboardView) => void;
  onSignOut: () => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentView, onViewChange, onSignOut, collapsed, onToggle }: SidebarProps) {
  const menuItems = [
    { id: DashboardView.OVERVIEW, icon: '🏠', label: 'Dashboard' },
    { id: DashboardView.SCRIPTS, icon: '✍️', label: 'Script Studio' },
    { id: DashboardView.HISTORY, icon: '📜', label: 'Script History' },
    { id: DashboardView.ANALYTICS, icon: '📊', label: 'Analytics' },
    { id: DashboardView.VOICE, icon: '🎙️', label: 'Voice Training' },
    { id: DashboardView.SETTINGS, icon: '⚙️', label: 'Settings' },
  ];

  const sidebarClass = collapsed ? 'w-20' : 'w-64';
  const logoContainerClass = collapsed ? 'justify-center p-4' : '';
  const buttonClass = collapsed ? 'justify-center p-3' : 'gap-3 px-4 py-3';
  const signOutClass = collapsed ? 'justify-center p-3' : 'gap-3 px-4 py-3';

  return (
    <div className={`h-full flex flex-col border-r border-white/5 bg-gray-900 transition-all duration-300 relative ${sidebarClass}`}>
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-gray-800 border border-white/10 rounded-full flex items-center justify-center text-[10px] text-gray-400 hover:text-teal-400 transition-colors z-50 shadow-lg"
      >
        {collapsed ? '→' : '←'}
      </button>

      <div className={`p-6 flex items-center gap-3 overflow-hidden ${logoContainerClass}`}>
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center">
          <span className="text-black font-bold">S</span>
        </div>
        {!collapsed && <span className="font-bold text-lg whitespace-nowrap">Scriptwin</span>}
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-hidden">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center transition-all ${buttonClass} rounded-xl ${
              currentView === item.id
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
            title={collapsed ? item.label : undefined}
          >
            <span className="text-lg flex-shrink-0">{item.icon}</span>
            {!collapsed && <span className="font-medium whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 overflow-hidden">
        {!collapsed ? (
          <div className="bg-white/5 rounded-2xl p-4 mb-4">
            <div className="text-xs text-gray-500 mb-1 uppercase tracking-tighter">Current Plan</div>
            <div className="text-sm font-bold text-white mb-2">Pro Creator</div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[60%] h-full bg-teal-500"></div>
            </div>
            <div className="text-[10px] text-gray-500 mt-2">12/20 Unlimited Projects</div>
          </div>
        ) : (
          <div className="flex justify-center mb-4">
            <div className="w-2 h-8 bg-white/5 rounded-full relative overflow-hidden">
              <div className="absolute bottom-0 w-full h-[60%] bg-teal-500"></div>
            </div>
          </div>
        )}

        <button
          onClick={onSignOut}
          className={`w-full flex items-center ${signOutClass} rounded-xl text-gray-500 hover:text-red-400 transition`}
          title={collapsed ? 'Sign Out' : undefined}
        >
          <span className="flex-shrink-0">🚪</span>
          {!collapsed && <span className="font-medium whitespace-nowrap">Sign Out</span>}
        </button>
      </div>
    </div>
  );
}
