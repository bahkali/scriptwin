'use client';

import { useState, useRef, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import InteractiveDemo from '@/components/landing/InteractiveDemo';
import ScriptDetailsView from '@/components/dashboard/ScriptDetailsView';
import { DashboardView, FullVideoPackage, HistoryRecord, Integrations } from '@/types';

interface DashboardProps {
  onSignOut: () => void;
}

export default function Dashboard({ onSignOut }: DashboardProps) {
  const [view, setView] = useState<DashboardView>(DashboardView.OVERVIEW);
  const [currentPackage, setCurrentPackage] = useState<FullVideoPackage | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [activeSettingsTab, setActiveSettingsTab] = useState<'profile' | 'integrations' | 'billing'>('profile');

  const [integrations, setIntegrations] = useState<Integrations>({
    googleDrive: true,
    youtube: false,
  });

  const [history] = useState<HistoryRecord[]>([
    { id: '1', topic: 'iPhone 16 Pro Cinematic Settings', date: '2025-01-20', titlesCount: 3, exportedTo: ['Drive'] },
    { id: '2', topic: 'The Future of AI Video Editors', date: '2025-01-18', titlesCount: 3, exportedTo: [] },
    { id: '3', topic: 'MrBeast Viral Secrets Breakdown', date: '2025-01-15', titlesCount: 3, exportedTo: ['YouTube'] },
  ]);

  const handlePackageGenerated = (pkg: FullVideoPackage) => {
    setCurrentPackage(pkg);
    setView(DashboardView.SCRIPT_DETAILS);
    window.scrollTo(0, 0);
  };

  const viewHistoryItem = (record: HistoryRecord) => {
    setCurrentPackage({
      topic: record.topic,
      titles: ["Best settings for iPhone 16", "Cinematic iPhone tutorial", "Viral iPhone video settings"],
      description: `Complete guide to ${record.topic}. Boost your quality now.`,
      keywords: ["iPhone", "Cinematic", "Tech", "Apple"],
      script: `[Intense B-Roll of lens]\n\nCreator: You want your iPhone to look like a movie? Here is how...`,
      thumbnailPrompt: "Close up of iPhone 16 Pro lens with neon lens flares, dark background."
    });
    setView(DashboardView.SCRIPT_DETAILS);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const renderContent = () => {
    switch (view) {
      case DashboardView.OVERVIEW:
        return (
          <div className="space-y-10 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="glass-card p-8 rounded-3xl border-white/5 flex flex-col justify-between h-full">
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Weekly Channel Reach</div>
                <div className="text-4xl font-black text-teal-400 tracking-tight">142.8K</div>
                <div className="text-[10px] text-gray-500 mt-4 uppercase font-bold tracking-widest">+12% vs last month</div>
              </div>
              <div className="glass-card p-8 rounded-3xl border-white/5 flex flex-col justify-between h-full">
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Productivity Surplus</div>
                <div className="text-4xl font-black text-cyan-400 tracking-tight">14.5 hrs</div>
                <div className="text-[10px] text-gray-500 mt-4 uppercase font-bold tracking-widest">Saved in Production</div>
              </div>
              <div className="glass-card p-8 rounded-3xl border-white/5 flex flex-col justify-between h-full">
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Authentic Retention</div>
                <div className="text-4xl font-black text-white tracking-tight">94%</div>
                <div className="text-[10px] text-gray-500 mt-4 uppercase font-bold tracking-widest">Match Quality Score</div>
              </div>
            </div>

            <div className="glass-card p-10 sm:p-14 rounded-[2.5rem] border-white/5 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 flex flex-col items-center text-center space-y-6">
              <h3 className="text-3xl font-black tracking-tight text-white">Ready for the next viral hit?</h3>
              <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed font-medium">Our trend engine suggests content creators in your niche are seeing massive gains with AI-benchmarked hooks. Start a production cycle now.</p>
              <button onClick={() => setView(DashboardView.SCRIPTS)} className="bg-teal-500 text-black font-black px-12 py-4 rounded-2xl uppercase tracking-[0.2em] hover:brightness-110 shadow-xl shadow-teal-500/10 transition">Open Creator Studio</button>
            </div>
          </div>
        );
      case DashboardView.SCRIPTS:
        return (
          <div className="animate-fade-in -mt-16 sm:-mt-20">
            <InteractiveDemo onPackageGenerated={handlePackageGenerated} />
          </div>
        );
      case DashboardView.HISTORY:
        return (
          <div className="animate-fade-in space-y-8 max-w-5xl mx-auto w-full">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-white tracking-tight mb-2">Production Archive</h2>
                <p className="text-gray-500 text-sm font-medium">Review and re-export previous high-fidelity scripts.</p>
              </div>
              <span className="text-[10px] font-black text-gray-400 bg-white/5 px-4 py-2 rounded-full uppercase tracking-widest border border-white/10">3 Projects Saved</span>
            </div>
            <div className="grid gap-5">
              {history.map(record => (
                <div
                  key={record.id}
                  className="glass-card p-6 rounded-[2rem] border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:border-teal-500/30 transition-all duration-300 cursor-pointer group hover:bg-white/[0.03]"
                  onClick={() => viewHistoryItem(record)}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl border border-white/5 group-hover:scale-110 transition-transform">📜</div>
                    <div>
                      <h3 className="font-bold text-xl text-white group-hover:text-teal-400 transition-colors leading-tight mb-1">{record.topic}</h3>
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{record.date} • {record.titlesCount} Variations</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-start">
                    <div className="flex -space-x-3">
                      {record.exportedTo.includes('Drive') && <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-black border-2 border-black shadow-lg" title="Synced to Drive">D</div>}
                      {record.exportedTo.includes('YouTube') && <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-black border-2 border-black shadow-lg" title="Draft created">Y</div>}
                    </div>
                    <button className="bg-white/5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition border border-white/5">
                      View Kit →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case DashboardView.SCRIPT_DETAILS:
        return currentPackage ? (
          <ScriptDetailsView
            packageData={currentPackage}
            onBack={() => setView(DashboardView.SCRIPTS)}
            integrations={integrations}
          />
        ) : <InteractiveDemo onPackageGenerated={handlePackageGenerated} />;
      case DashboardView.SETTINGS:
        return (
          <div className="animate-fade-in space-y-10 max-w-4xl mx-auto w-full">
            <div>
              <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Creator Settings</h2>
              <p className="text-gray-500 text-sm font-medium">Manage profile, connected accounts and creator subscription.</p>
            </div>

            <div className="flex border-b border-white/5 mb-10 overflow-x-auto custom-scrollbar">
              {(['profile', 'integrations', 'billing'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveSettingsTab(tab)}
                  className={`px-8 py-4 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-300 whitespace-nowrap ${
                    activeSettingsTab === tab
                      ? 'text-teal-400 border-b-2 border-teal-400'
                      : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeSettingsTab === 'profile' && (
              <div className="glass-card p-10 rounded-[2.5rem] border-white/5 space-y-10">
                <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-4xl shadow-2xl shadow-teal-500/20 text-black font-black">
                    JD
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-2xl font-black text-white mb-1">John Doe</h3>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide">Creative Director @ TechDaily Network</p>
                    <button className="text-[10px] text-teal-400 mt-4 font-black uppercase tracking-[0.2em] hover:text-teal-300 transition">Change Avatar</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/5">
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">Display Name</label>
                    <input type="text" defaultValue="John Doe" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-base font-medium focus:border-teal-500/50 outline-none transition" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">Email Address</label>
                    <input type="email" defaultValue="john@techdaily.com" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-base font-medium focus:border-teal-500/50 outline-none transition" />
                  </div>
                </div>

                <button className="bg-teal-500 text-black px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:brightness-110 shadow-xl shadow-teal-500/10 transition">Save Profile Changes</button>
              </div>
            )}

            {activeSettingsTab === 'integrations' && (
              <div className="glass-card p-8 sm:p-10 rounded-[2.5rem] border-white/5">
                <h2 className="text-xl font-black text-white mb-10 tracking-tight">Connected Creator Hubs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between min-h-[160px] ${integrations.googleDrive ? 'bg-blue-500/10 border-blue-500/40 shadow-[0_0_40px_rgba(59,130,246,0.1)]' : 'bg-white/[0.03] border-white/5'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">📁</div>
                        <div>
                          <div className="font-black text-lg text-white">Google Drive</div>
                          <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Cloud Storage API</div>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${integrations.googleDrive ? 'bg-teal-400 animate-pulse' : 'bg-gray-700'}`}></div>
                    </div>
                    <button
                      onClick={() => setIntegrations(p => ({...p, googleDrive: !p.googleDrive}))}
                      className={`w-full mt-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${integrations.googleDrive ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30' : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
                    >
                      {integrations.googleDrive ? 'Disconnect API' : 'Connect Account'}
                    </button>
                  </div>
                  <div className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between min-h-[160px] ${integrations.youtube ? 'bg-red-500/10 border-red-500/40 shadow-[0_0_40px_rgba(239,68,68,0.1)]' : 'bg-white/[0.03] border-white/5'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">📺</div>
                        <div>
                          <div className="font-black text-lg text-white">YouTube CMS</div>
                          <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Channel Metadata</div>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${integrations.youtube ? 'bg-teal-400 animate-pulse' : 'bg-gray-700'}`}></div>
                    </div>
                    <button
                      onClick={() => setIntegrations(p => ({...p, youtube: !p.youtube}))}
                      className={`w-full mt-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${integrations.youtube ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
                    >
                      {integrations.youtube ? 'Disconnect API' : 'Connect Account'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeSettingsTab === 'billing' && (
              <div className="glass-card p-10 rounded-[2.5rem] border-white/5 space-y-12">
                <div className="flex flex-col sm:flex-row justify-between items-center bg-teal-500/10 p-8 rounded-3xl border border-teal-500/30 shadow-2xl">
                  <div className="text-center sm:text-left mb-6 sm:mb-0">
                    <h3 className="text-2xl font-black text-white tracking-tight">Pro Creator Suite</h3>
                    <p className="text-teal-400 text-sm font-bold uppercase tracking-wider mt-1">$49.99 / Month • Monthly Cycle</p>
                  </div>
                  <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition border border-white/10 shadow-xl">Upgrade Plan</button>
                </div>

                <div className="space-y-6 pt-6 border-t border-white/5">
                  <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Subscription Resource Allocation</h4>
                  <div className="bg-white/[0.02] rounded-3xl p-6 sm:p-8 border border-white/5">
                    <div className="flex justify-between items-center text-sm mb-4">
                      <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">AI Rendering Credits Used</span>
                      <span className="text-white font-black">60%</span>
                    </div>
                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
                      <div className="w-[60%] h-full bg-gradient-to-r from-teal-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Billing cycle resets: Feb 1, 2025</p>
                      <p className="text-[10px] text-teal-400 font-bold uppercase tracking-widest underline cursor-pointer">View detailed logs</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      default:
        return <div className="p-24 text-center opacity-30 italic font-semibold text-lg tracking-tight">AI Engine Module optimization in progress...</div>;
    }
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans">
      <Sidebar
        currentView={view}
        onViewChange={setView}
        onSignOut={onSignOut}
        collapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <main className="flex-1 overflow-y-auto custom-scrollbar flex flex-col min-w-0 bg-gray-900 relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-teal-500/5 blur-[120px] pointer-events-none"></div>
        <header className="h-20 px-8 sm:px-10 border-b border-white/5 flex items-center justify-between sticky top-0 bg-gray-900/90 backdrop-blur-md z-40">
          <h1 className="text-lg font-black capitalize tracking-[0.15em] text-white">
            {view === DashboardView.SCRIPT_DETAILS ? 'Video Package Control' : view.toLowerCase().replace('_', ' ')}
          </h1>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-4 hover:bg-white/5 py-2 px-3 rounded-2xl transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-2xl bg-teal-500 flex items-center justify-center border border-teal-500/30 shadow-lg text-xs text-black font-black">
                JD
              </div>
              <span className={`text-[10px] text-gray-500 font-black transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-gray-800 border border-white/10 rounded-3xl p-3 shadow-2xl animate-fade-in-down z-50">
                <div className="px-5 py-4 border-b border-white/5 mb-2">
                  <div className="text-sm font-bold text-white">John Doe</div>
                  <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Creator License • Tier 1</div>
                </div>
                <button
                  onClick={() => { setView(DashboardView.SETTINGS); setIsDropdownOpen(false); }}
                  className="w-full text-left px-4 py-3.5 hover:bg-white/5 rounded-2xl transition-all duration-200 text-xs font-bold flex items-center gap-4 group"
                >
                  <span className="group-hover:scale-110 transition-transform">⚙️</span> Settings
                </button>
                <div className="h-px bg-white/10 my-2 mx-4"></div>
                <button
                  onClick={onSignOut}
                  className="w-full text-left px-4 py-3.5 hover:bg-white/5 rounded-2xl transition-all duration-200 text-xs font-black text-red-400 uppercase tracking-widest flex items-center gap-4 group"
                >
                  <span className="group-hover:scale-110 transition-transform">🚪</span> Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="p-8 sm:p-12 pb-40 max-w-7xl mx-auto w-full relative z-10">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
