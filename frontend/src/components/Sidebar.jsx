import React from 'react';
import { 
  Home, BarChart3, Dna, Compass, Network, TrendingUp, Cpu, 
  Sliders, Database, BrainCircuit, BookOpen, X, ShieldCheck
} from 'lucide-react';

export default function Sidebar({ activeTab, onSelectTab, isMobileOpen, onCloseMobile, user, onOpenAuth }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, badge: null },
    { id: 'overview', label: 'Executive Overview', icon: BarChart3, badge: 'KPI' },
    { id: 'waste-dna', label: 'Waste DNA', icon: Dna, badge: null },
    { id: 'opportunity', label: 'Opportunities', icon: Compass, badge: 'AI' },
    { id: 'network', label: 'Symbiosis Graph', icon: Network, badge: null },
    { id: 'market', label: 'Market Intelligence', icon: TrendingUp, badge: 'ML' },
    { id: 'digital-twin', label: 'Digital Twin', icon: Cpu, badge: 'IoT' },
    { id: 'simulator', label: 'What-If Simulator', icon: Sliders, badge: 'SIGNATURE', highlight: true },
    { id: 'datasets', label: 'Data Catalog', icon: Database, badge: null },
    { id: 'ml-performance', label: 'AI Validation', icon: BrainCircuit, badge: 'R² 0.97' },
    { id: 'documentation', label: 'Docs & Viva Guide', icon: BookOpen, badge: '35 Q&A' }
  ];

  const handleItemClick = (id) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden animate-in fade-in duration-200"
        />
      )}

      {/* Main Sidebar (Desktop Sticky / Mobile Drawer) */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#101827] border-r border-white/[0.08] flex flex-col justify-between
        transition-transform duration-200 ease-in-out
        lg:translate-x-0 lg:static lg:h-screen lg:z-30
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Header / Brand Logo */}
        <div>
          <div className="p-4 border-b border-white/[0.08] flex items-center justify-between">
            <div 
              onClick={() => handleItemClick('home')}
              className="flex items-center space-x-3 cursor-pointer group select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#10B981] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-[#10B981]/20 group-hover:scale-105 transition-transform shrink-0">
                <span className="text-lg">♻️</span>
              </div>
              <div className="leading-tight">
                <div className="text-sm font-extrabold tracking-tight text-[#F1F5F9] group-hover:text-[#10B981] transition-colors">
                  WASTE2WEALTH <span className="text-[#10B981]">4.0</span>
                </div>
                <div className="text-[10px] text-[#64748B] font-mono tracking-tight uppercase">
                  Circular Intelligence
                </div>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#131F30]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links List */}
          <div className="p-3">
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#64748B] px-3 mb-2">
              Platform Modules
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`
                      w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group
                      ${isActive 
                        ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/35 font-semibold shadow-sm shadow-[#10B981]/10' 
                        : item.highlight
                        ? 'text-[#F59E0B] hover:bg-[#F59E0B]/10 hover:text-[#F59E0B] border border-transparent'
                        : 'text-[#94A3B8] hover:bg-[#131F30] hover:text-[#F1F5F9] border border-transparent'}
                    `}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? 'text-[#10B981]' : item.highlight ? 'text-[#F59E0B]' : 'text-[#64748B] group-hover:text-[#F1F5F9]'
                      }`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={`text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                        item.highlight 
                          ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                          : isActive
                          ? 'bg-[#10B981]/20 text-[#10B981]'
                          : 'bg-[#131F30] text-[#64748B]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom User Persona Card (Compact & Professionally Labeled) */}
        <div className="p-3 border-t border-white/[0.08] bg-[#080D18]/60">
          <div className="p-2.5 rounded-xl bg-[#131F30] border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              <img 
                src={user?.avatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"} 
                alt="Profile Avatar" 
                className="w-8 h-8 rounded-full border border-[#10B981]/40 object-cover shrink-0"
              />
              <div className="leading-tight truncate">
                <div className="text-xs font-semibold text-[#F1F5F9] truncate">
                  {user?.name || "Dr. Sarah Jenkins"}
                </div>
                <div className="text-[10px] text-[#94A3B8] truncate">
                  {user?.role || "Chief Sustainability Officer"}
                </div>
                <div className="text-[8px] font-mono text-[#06B6D4] uppercase tracking-wider mt-0.5">
                  Demo Persona
                </div>
              </div>
            </div>

            <button
              onClick={onOpenAuth}
              title="Change Account / Persona"
              className="p-1 rounded-md text-[#64748B] hover:text-[#10B981] hover:bg-[#19263A] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
