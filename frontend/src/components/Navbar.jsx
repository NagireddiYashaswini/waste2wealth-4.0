import React from 'react';
import { 
  BarChart3, Dna, Compass, Network, TrendingUp, Cpu, 
  Sliders, Database, BrainCircuit, BookOpen, ShieldCheck, 
  LogIn, LogOut, ChevronDown, Activity, Factory, Home
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, user, onOpenAuth, onLogout }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'waste-dna', label: 'Waste DNA', icon: Dna },
    { id: 'opportunity', label: 'Opportunities', icon: Compass },
    { id: 'network', label: 'Symbiosis Graph', icon: Network },
    { id: 'market', label: 'Market Intel', icon: TrendingUp },
    { id: 'digital-twin', label: 'Digital Twin', icon: Cpu },
    { id: 'simulator', label: 'What-If Simulator', icon: Sliders, highlight: true },
    { id: 'datasets', label: 'Data Catalog', icon: Database },
    { id: 'ml-performance', label: 'AI Validation', icon: BrainCircuit },
    { id: 'documentation', label: 'Docs & Viva', icon: BookOpen }
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      {/* Top Utility Ticker Bar */}
      <div className="border-b border-slate-800/50 px-4 py-1.5 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1.5 text-emerald-400 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow"></span>
            <span>ECOSYSTEM ONLINE</span>
          </span>
          <span className="text-slate-600">|</span>
          <span>150 Facilities Monitored</span>
          <span className="text-slate-600">|</span>
          <span>9 Core Industrial Verticals</span>
          <span className="text-slate-600">|</span>
          <span>Scope 3 Abatement: <b className="text-emerald-400">725,000 tCO₂e/yr</b></span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-800/60 text-slate-300 font-mono text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>ISO 14001 / CPCB Compliant</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="font-mono text-[11px] text-cyan-400">v4.0.0 Enterprise</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Identity */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <span className="text-xl">♻️</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  WASTE2WEALTH <span className="text-emerald-400 font-extrabold">4.0</span>
                </span>
                <span className="px-1.5 py-0.2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded uppercase tracking-wider">
                  Industry 4.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                Autonomous Industrial Circular Economy Platform
              </p>
            </div>
          </div>

          {/* User Auth Control */}
          <div className="flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3 pl-3 border-l border-slate-800">
                <img 
                  src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
                  alt={user.name} 
                  className="w-8 h-8 rounded-full border border-emerald-500/50 object-cover"
                />
                <div className="hidden md:block text-left text-xs">
                  <div className="font-semibold text-slate-200">{user.name}</div>
                  <div className="text-[10px] text-emerald-400 truncate max-w-[140px]">{user.role}</div>
                </div>
                <button
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors border border-slate-800"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Enterprise Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 overflow-x-auto py-2 no-scrollbar border-t border-slate-900/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 shadow-sm shadow-emerald-500/10'
                    : item.highlight
                    ? 'text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 border border-amber-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/70 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : item.highlight ? 'text-amber-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
