import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function MetricCard({ title, value, subtitle, delta, isPositive, icon: Icon, color = 'emerald' }) {
  const colorMap = {
    emerald: {
      border: 'hover:border-[#10B981]/50',
      badge: 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/25',
      iconBg: 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20',
      val: 'text-[#F1F5F9]'
    },
    cyan: {
      border: 'hover:border-[#06B6D4]/50',
      badge: 'bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/25',
      iconBg: 'bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20',
      val: 'text-[#F1F5F9]'
    },
    amber: {
      border: 'hover:border-[#F59E0B]/50',
      badge: 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/25',
      iconBg: 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20',
      val: 'text-[#F1F5F9]'
    },
    blue: {
      border: 'hover:border-[#3B82F6]/50',
      badge: 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/25',
      iconBg: 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20',
      val: 'text-[#F1F5F9]'
    },
    rose: {
      border: 'hover:border-[#EF4444]/50',
      badge: 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/25',
      iconBg: 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20',
      val: 'text-[#F1F5F9]'
    }
  };

  const scheme = colorMap[color] || colorMap.emerald;

  return (
    <div className={`p-4 rounded-xl bg-[#131F30] border border-white/[0.08] ${scheme.border} transition-all duration-200 shadow-lg group`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-mono font-medium text-[#94A3B8] uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className={`p-1.5 rounded-lg ${scheme.iconBg}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="my-1">
        <span className={`text-2xl font-black tracking-tight ${scheme.val}`}>{value}</span>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#94A3B8] mt-2 pt-2 border-t border-white/[0.04]">
        <span className="truncate max-w-[65%]">{subtitle}</span>
        {delta && (
          <span className={`inline-flex items-center space-x-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
            isPositive ? 'bg-[#10B981]/15 text-[#10B981]' : 'bg-[#EF4444]/15 text-[#EF4444]'
          }`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            <span>{delta}</span>
          </span>
        )}
      </div>
    </div>
  );
}