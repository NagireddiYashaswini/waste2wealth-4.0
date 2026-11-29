import React from 'react';
import { ShieldCheck, Activity, User, LogIn, LogOut, Menu } from 'lucide-react';

export default function TopStatusBar({ user, onOpenAuth, onLogout, onToggleMobileSidebar }) {
  return (
    <div className="sticky top-0 z-40 bg-[#080D18]/95 backdrop-blur-md border-b border-white/[0.08] px-4 lg:px-6 py-2.5 flex items-center justify-between text-xs text-[#94A3B8]">
      {/* Left: Mobile Menu Toggle & System Telemetry Badges */}
      <div className="flex items-center space-x-3 lg:space-x-4 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-1.5 rounded-lg bg-[#131F30] border border-white/[0.08] text-slate-300 hover:text-white"
          title="Toggle Navigation"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Status Indicator */}
        <div className="flex items-center space-x-1.5 bg-[#10B981]/10 border border-[#10B981]/25 px-2.5 py-1 rounded-full text-[#10B981] font-mono text-[11px] font-semibold shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#10B981] live-indicator"></span>
          <span>SYSTEM STATUS: ONLINE</span>
        </div>

        <div className="hidden sm:flex items-center space-x-3 text-[11px] font-mono shrink-0">
          <span className="text-[#64748B]">|</span>
          <div className="flex items-center space-x-1">
            <span className="text-[#64748B]">FACILITIES:</span>
            <span className="text-[#F1F5F9] font-bold">150 PLANTS</span>
          </div>
          <span className="text-[#64748B]">|</span>
          <div className="flex items-center space-x-1">
            <span className="text-[#64748B]">SECTORS:</span>
            <span className="text-[#F1F5F9] font-bold">9 VERTICALS</span>
          </div>
          <span className="text-[#64748B]">|</span>
          <div className="flex items-center space-x-1">
            <span className="text-[#64748B]">SCOPE 3 ABATED:</span>
            <span className="text-[#10B981] font-bold">725,000 tCO₂e/yr</span>
          </div>
        </div>
      </div>

      {/* Right: Environment Notice & Compact User Section */}
      <div className="flex items-center space-x-3 shrink-0">
        <span className="hidden md:inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-[#94A3B8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]"></span>
          <span>DEMO SIMULATION</span>
        </span>

        <span className="text-[#64748B] hidden md:inline">|</span>

        <span className="font-mono text-[10px] text-[#64748B] hidden sm:inline">v4.0.0</span>

        {/* Compact User Section */}
        {user ? (
          <div className="flex items-center space-x-2.5 pl-2 border-l border-white/[0.08]">
            <img 
              src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
              alt={user.name} 
              className="w-7 h-7 rounded-full border border-[#10B981]/40 object-cover"
            />
            <div className="hidden xl:block text-left leading-tight">
              <div className="text-[11px] font-semibold text-[#F1F5F9] truncate max-w-[130px]">{user.name}</div>
              <div className="text-[9px] text-[#06B6D4] font-mono truncate max-w-[130px]">{user.role}</div>
            </div>
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg bg-[#101827] hover:bg-[#131F30] text-[#94A3B8] hover:text-[#EF4444] transition-colors border border-white/[0.08]"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#080D18] font-bold text-xs shadow-md transition-all"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </div>
  );
}
