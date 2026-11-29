import React from 'react';
import { ShieldCheck, Database, Cpu, Leaf } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080D18] text-[#94A3B8] text-xs py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-[#F1F5F9] font-bold text-sm mb-2">
              <span className="text-lg">♻️</span>
              <span>WASTE2WEALTH 4.0</span>
            </div>
            <p className="text-[#94A3B8] text-xs leading-relaxed mb-3">
              Autonomous industrial resource optimization platform integrating material physical-chemical DNA profiling, 
              supervised ML economic valuation, cyber-physical digital twins, and circular symbiosis networks.
            </p>
            <div className="flex items-center space-x-2 text-[#10B981] font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] live-indicator"></span>
              <span>Zero-Vision Data Science Architecture</span>
            </div>
          </div>

          <div>
            <h4 className="text-[#F1F5F9] font-mono font-semibold mb-3 text-xs tracking-wider uppercase">Platform Modules</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => onNavigate('overview')} className="hover:text-[#10B981] transition-colors">Executive Telemetry</button></li>
              <li><button onClick={() => onNavigate('waste-dna')} className="hover:text-[#10B981] transition-colors">Industrial Waste DNA</button></li>
              <li><button onClick={() => onNavigate('opportunity')} className="hover:text-[#10B981] transition-colors">Opportunity Discovery</button></li>
              <li><button onClick={() => onNavigate('network')} className="hover:text-[#10B981] transition-colors">Symbiosis Network Graph</button></li>
              <li><button onClick={() => onNavigate('simulator')} className="hover:text-[#F59E0B] transition-colors text-[#F59E0B]">What-If Wealth Simulator</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F1F5F9] font-mono font-semibold mb-3 text-xs tracking-wider uppercase">Governance & Data</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => onNavigate('datasets')} className="hover:text-[#10B981] transition-colors">Data Provenance Catalog</button></li>
              <li><button onClick={() => onNavigate('ml-performance')} className="hover:text-[#10B981] transition-colors">Model Evaluation Metrics (R²=0.968)</button></li>
              <li><button onClick={() => onNavigate('documentation')} className="hover:text-[#10B981] transition-colors">Full Project Report (3,000+ words)</button></li>
              <li><button onClick={() => onNavigate('documentation')} className="hover:text-[#10B981] transition-colors">35 Viva Voce Questions & Answers</button></li>
              <li><button onClick={() => onNavigate('documentation')} className="hover:text-[#10B981] transition-colors">Presentation Slide Deck Outline</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F1F5F9] font-mono font-semibold mb-3 text-xs tracking-wider uppercase">Compliance & Mode</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center space-x-2 text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>Simulated Environment • 150 Facilities</span>
              </div>
              <div className="flex items-center space-x-2 text-[#94A3B8]">
                <Leaf className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>CPCB India Hazardous Classification</span>
              </div>
              <div className="flex items-center space-x-2 text-[#94A3B8]">
                <Database className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Local SQLite Embedded Engine</span>
              </div>
              <div className="flex items-center space-x-2 text-[#94A3B8]">
                <Cpu className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Local Inference • Zero Cloud API Costs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between text-[#64748B] text-[11px] font-mono">
          <div>
            © 2026 WASTE2WEALTH 4.0 Architecture • Industry 4.0 Capstone Research Platform
          </div>
          <div className="mt-2 md:mt-0">
            React + Vite 6 + FastAPI + SQLite + Scikit-Learn
          </div>
        </div>
      </div>
    </footer>
  );
}