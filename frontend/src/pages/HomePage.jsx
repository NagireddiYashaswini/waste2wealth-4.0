import React from 'react';
import { 
  ArrowRight, ShieldCheck, Cpu, Sliders, Dna, Network, 
  TrendingUp, Factory, Database, Leaf, CheckCircle2, Zap,
  Activity, Sparkles, Layers, DollarSign, BarChart2
} from 'lucide-react';

export default function HomePage({ onNavigate, onOpenAuth }) {
  const sectors = [
    { name: 'Steel & Metallurgy', waste: 'Blast furnace slag, mill scale, EAF dust', icon: '⚙️', recovery: '$24.2M/yr' },
    { name: 'Automobile Manufacturing', waste: 'Al sheet offcuts, stamping scrap, coolants', icon: '🚗', recovery: '$18.5M/yr' },
    { name: 'Cement & Power', waste: 'Fly ash, synthetic gypsum, kiln dust', icon: '🏭', recovery: '$14.1M/yr' },
    { name: 'Chemical & Solvents', waste: 'Spent solvents, distillation bottom residues', icon: '🧪', recovery: '$9.8M/yr' },
    { name: 'Food Processing', waste: 'Brewer spent grain, bagasse, bio-mass', icon: '🌾', recovery: '$4.6M/yr' },
    { name: 'Plastics & Polymers', waste: 'HDPE regrind, PET bottle flake, PP offcuts', icon: '🧴', recovery: '$7.4M/yr' },
    { name: 'Paper & Pulp Mills', waste: 'Corrugated OCC, de-inking fiber sludge', icon: '📦', recovery: '$3.9M/yr' },
    { name: 'Electronics Manufacturing', waste: 'High-purity copper offcuts, PCB solder trim', icon: '💻', recovery: '$5.2M/yr' },
    { name: 'Textiles & Garments', waste: 'Cotton comber noil, yarn shoddy fiber', icon: '🧵', recovery: '$1.8M/yr' }
  ];

  const coreEngines = [
    {
      id: 'waste-dna',
      title: 'Waste DNA & Assay Engine',
      subtitle: 'Multi-parameter physical & chemical profiling',
      desc: 'Assesses laboratory chemical assays (purity, moisture, foreign contamination, hazardous classification) to calculate standardized Circular Compatibility Scores (0–100) and Grade A/B/C tiering.',
      icon: Dna,
      accent: 'emerald',
      badge: 'Zero Computer Vision',
      tags: ['Chemical Purity', 'Moisture %', 'Contaminants', 'Hazard Tier']
    },
    {
      id: 'opportunity',
      title: 'Cross-Industry Opportunity Discovery',
      subtitle: 'Bipartite constraint matching & logistics optimization',
      desc: 'Matches generator waste output with receiver specifications using multi-criteria matrix scoring. Solves Haversine transit costs ($0.11/t-km) to guarantee net positive economic return.',
      icon: Network,
      accent: 'cyan',
      badge: 'Bipartite Optimization',
      tags: ['Haversine Matrix', 'Freight Tariffs', 'Net Profitability', 'B2B Routing']
    },
    {
      id: 'network',
      title: 'Symbiosis Knowledge Graph',
      subtitle: 'Interactive multi-facility material flow topology',
      desc: 'Visualizes 600 verified material exchange pathways between 150 industrial plants. Calculates degree centrality, identifies anchor regional hubs, and maps supply chain interdependencies.',
      icon: Layers,
      accent: 'blue',
      badge: 'Graph Analytics',
      tags: ['Degree Centrality', 'Regional Hubs', 'Material Volumes', 'Node Clustering']
    },
    {
      id: 'market',
      title: 'Market Intelligence & ML Pricing',
      subtitle: 'Supervised Random Forest valuation & scrap indexing',
      desc: 'Trained on 3,000+ commercial transactions to predict net material value per ton with R² = 0.968 accuracy. Tracks 24-month historical price trends for copper, aluminum, HDPE, and slag.',
      icon: TrendingUp,
      accent: 'indigo',
      badge: 'R² = 0.968 Model',
      tags: ['Random Forest', 'Feature Importance', 'Price Forecasts', 'Market Arbitrage']
    },
    {
      id: 'digital-twin',
      title: 'Digital Twin SCADA Telemetry',
      subtitle: 'Simulated plant-floor IIoT energy & scrap streams',
      desc: 'Continuous digital twin representation of facility operational parameters including shredder power demand (kW), kiln temperatures (°C), and real-time scrap generation velocity.',
      icon: Cpu,
      accent: 'teal',
      badge: 'IIoT Concept',
      tags: ['Power kW SCADA', 'Vibration Index', 'Scrap Velocity', 'Anomaly Triggers']
    },
    {
      id: 'simulator',
      title: 'What-If Scenario Simulator',
      subtitle: 'Macroeconomic policy stress-testing & sensitivity analysis',
      desc: 'Simulate policy shifts: adjust production throughput (+30%), diesel freight costs (+20%), virgin-material tax credits, and plant shutdowns to compute instantaneous ROI and carbon deltas.',
      icon: Sliders,
      accent: 'amber',
      badge: 'Signature Module',
      tags: ['Sensitivity Matrix', 'Carbon Arbitrage', 'Multi-Variable Sliders', 'Scenario Deltas']
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative rounded-2xl bg-gradient-to-br from-[#101827] via-[#0E1524] to-[#080D18] border border-white/[0.08] p-6 lg:p-10 overflow-hidden shadow-2xl">
        {/* Subtle Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-[#10B981] text-xs font-mono font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#10B981] live-indicator"></span>
              <span>INDUSTRY 4.0 | AUTONOMOUS INDUSTRIAL RESOURCE OPTIMIZATION</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F5F9] leading-tight">
              Turn Industrial Waste Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#3B82F6]">
                Industrial Wealth.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
              Discover cross-industry symbiosis opportunities, predict material valuations with machine learning, 
              and simulate multi-facility circular transformations across <strong className="text-[#F1F5F9]">150 manufacturing plants</strong>. 
              Engineering an autonomous bridge between waste generators and secondary raw material consumers.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('overview')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#080D18] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#10B981]/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#19263A] hover:bg-[#131F30] text-[#F59E0B] font-semibold text-xs border border-[#F59E0B]/30 hover:border-[#F59E0B]/60 transition-all transform hover:-translate-y-0.5"
              >
                <Sliders className="w-4 h-4 text-[#F59E0B]" />
                <span>Launch What-If Simulator</span>
              </button>
              <button
                onClick={() => onNavigate('waste-dna')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#131F30] hover:bg-[#19263A] text-[#94A3B8] hover:text-[#F1F5F9] font-semibold text-xs border border-white/[0.08] transition-all"
              >
                <Dna className="w-4 h-4 text-[#06B6D4]" />
                <span>Analyze Material DNA</span>
              </button>
            </div>

            {/* Scientific Discipline Notice */}
            <div className="pt-2 flex items-center space-x-2 text-xs text-[#64748B] font-mono">
              <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
              <span>Academic Standard: Zero Computer Vision. Validated on chemical assays, SCADA feeds & SQLite tables.</span>
            </div>
          </div>

          {/* Right Column: Industrial Circular Network SVG Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-square rounded-2xl bg-[#080D18]/90 border border-white/[0.08] p-4 flex flex-col justify-between shadow-inner">
              {/* Header Status Bar inside visual */}
              <div className="flex items-center justify-between text-[10px] font-mono border-b border-white/[0.06] pb-2 text-[#94A3B8]">
                <div className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping"></span>
                  <span className="text-[#10B981] font-semibold">CIRCULAR GRAPH ACTIVE</span>
                </div>
                <span>600 SYNERGY EDGES</span>
              </div>

              {/* Bespoke Interactive SVG Circular Flow Graphic */}
              <div className="relative flex-1 flex items-center justify-center py-2">
                <svg viewBox="0 0 320 320" className="w-full h-full max-w-[280px]">
                  <defs>
                    <linearGradient id="grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Outer Circular Flow Track */}
                  <circle cx="160" cy="160" r="115" fill="none" stroke="#131F30" strokeWidth="6" />
                  <circle 
                    cx="160" cy="160" r="115" 
                    fill="none" 
                    stroke="url(#grad-emerald)" 
                    strokeWidth="3" 
                    strokeDasharray="18 12" 
                    className="animate-spin"
                    style={{ transformOrigin: 'center', animationDuration: '30s' }}
                  />

                  {/* Inner Interconnecting Cross-Edges */}
                  <line x1="160" y1="45" x2="260" y2="115" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
                  <line x1="260" y1="115" x2="225" y2="235" stroke="#06B6D4" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
                  <line x1="225" y1="235" x2="95" y2="235" stroke="#3B82F6" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
                  <line x1="95" y1="235" x2="60" y2="115" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
                  <line x1="60" y1="115" x2="160" y2="45" stroke="#06B6D4" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />

                  {/* Central Autonomous Engine Core */}
                  <circle cx="160" cy="160" r="38" fill="#131F30" stroke="#10B981" strokeWidth="2" />
                  <circle cx="160" cy="160" r="28" fill="#10B981" fillOpacity="0.1" />
                  <text x="160" y="156" fill="#10B981" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">W2W-AI</text>
                  <text x="160" y="170" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">CORE HUB</text>

                  {/* Node 1: Steel Mill (Top) */}
                  <g className="cursor-pointer" onClick={() => onNavigate('network')}>
                    <circle cx="160" cy="45" r="18" fill="#19263A" stroke="#10B981" strokeWidth="2" />
                    <text x="160" y="49" fill="#F1F5F9" fontSize="12" textAnchor="middle">⚙️</text>
                    <text x="160" y="22" fill="#F1F5F9" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">STEEL MILL</text>
                  </g>

                  {/* Node 2: Cement Kiln (Top-Right) */}
                  <g className="cursor-pointer" onClick={() => onNavigate('network')}>
                    <circle cx="260" cy="115" r="18" fill="#19263A" stroke="#06B6D4" strokeWidth="2" />
                    <text x="260" y="119" fill="#F1F5F9" fontSize="12" textAnchor="middle">🏭</text>
                    <text x="290" y="118" fill="#F1F5F9" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="start">CEMENT</text>
                  </g>

                  {/* Node 3: Polymer Compounding (Bottom-Right) */}
                  <g className="cursor-pointer" onClick={() => onNavigate('network')}>
                    <circle cx="225" cy="235" r="18" fill="#19263A" stroke="#3B82F6" strokeWidth="2" />
                    <text x="225" y="239" fill="#F1F5F9" fontSize="12" textAnchor="middle">🧴</text>
                    <text x="245" y="250" fill="#F1F5F9" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="start">POLYMERS</text>
                  </g>

                  {/* Node 4: Chemical Synthesis (Bottom-Left) */}
                  <g className="cursor-pointer" onClick={() => onNavigate('network')}>
                    <circle cx="95" cy="235" r="18" fill="#19263A" stroke="#F59E0B" strokeWidth="2" />
                    <text x="95" y="239" fill="#F1F5F9" fontSize="12" textAnchor="middle">🧪</text>
                    <text x="75" y="250" fill="#F1F5F9" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="end">CHEMICAL</text>
                  </g>

                  {/* Node 5: Automotive Assembly (Top-Left) */}
                  <g className="cursor-pointer" onClick={() => onNavigate('network')}>
                    <circle cx="60" cy="115" r="18" fill="#19263A" stroke="#10B981" strokeWidth="2" />
                    <text x="60" y="119" fill="#F1F5F9" fontSize="12" textAnchor="middle">🚗</text>
                    <text x="32" y="118" fill="#F1F5F9" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="end">AUTO PLANT</text>
                  </g>
                </svg>
              </div>

              {/* Bottom live stats snippet inside visual */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.06] text-[10px] font-mono">
                <div className="bg-[#131F30] p-1.5 rounded flex items-center justify-between">
                  <span className="text-[#64748B]">HAVERSINE:</span>
                  <span className="text-[#06B6D4] font-bold">14.2 km avg</span>
                </div>
                <div className="bg-[#131F30] p-1.5 rounded flex items-center justify-between">
                  <span className="text-[#64748B]">NET SPREAD:</span>
                  <span className="text-[#10B981] font-bold">+$174/ton</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Macro Enterprise Metric Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#94A3B8]">
            Baseline Enterprise Telemetry
          </h2>
          <span className="text-[11px] font-mono text-[#64748B]">
            Simulated baseline data for 150 plants across 9 sectors
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          <div className="bg-[#131F30] border border-white/[0.08] p-4 rounded-xl shadow-lg relative overflow-hidden">
            <div className="text-[11px] font-mono uppercase text-[#94A3B8]">Waste Tracked</div>
            <div className="text-2xl font-black text-[#F1F5F9] mt-1">1.13M t</div>
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Annual byproduct generation</div>
          </div>

          <div className="bg-[#131F30] border border-[#10B981]/30 p-4 rounded-xl shadow-lg relative overflow-hidden">
            <div className="text-[11px] font-mono uppercase text-[#10B981] flex items-center justify-between">
              <span>Potential Value</span>
              <DollarSign className="w-3.5 h-3.5 text-[#10B981]" />
            </div>
            <div className="text-2xl font-black text-[#10B981] mt-1">$89.5M</div>
            <div className="text-[10px] text-[#10B981]/80 font-mono mt-1">+38.4% vs landfill disposal</div>
          </div>

          <div className="bg-[#131F30] border border-white/[0.08] p-4 rounded-xl shadow-lg relative overflow-hidden">
            <div className="text-[11px] font-mono uppercase text-[#94A3B8]">Symbiosis Matches</div>
            <div className="text-2xl font-black text-[#06B6D4] mt-1">600</div>
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Viable cross-industry routes</div>
          </div>

          <div className="bg-[#131F30] border border-white/[0.08] p-4 rounded-xl shadow-lg relative overflow-hidden">
            <div className="text-[11px] font-mono uppercase text-[#94A3B8]">Waste Diverted</div>
            <div className="text-2xl font-black text-[#3B82F6] mt-1">514,850 t</div>
            <div className="text-[10px] text-[#3B82F6] font-mono mt-1">45.4% circular recovery rate</div>
          </div>

          <div className="bg-[#131F30] border border-white/[0.08] p-4 rounded-xl shadow-lg relative overflow-hidden col-span-2 sm:col-span-1">
            <div className="text-[11px] font-mono uppercase text-[#94A3B8] flex items-center justify-between">
              <span>CO₂e Avoided</span>
              <Leaf className="w-3.5 h-3.5 text-[#10B981]" />
            </div>
            <div className="text-2xl font-black text-[#10B981] mt-1">725,000 t</div>
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Scope 3 industrial emissions</div>
          </div>
        </div>
      </section>

      {/* The Industrial Circular Intelligence Engine - 6 Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#F1F5F9] tracking-tight">
            The Industrial Circular Intelligence Engine
          </h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Engineered modular components delivering end-to-end intelligence from raw chemical assaying to macroeconomic policy stress-testing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreEngines.map((engine) => {
            const Icon = engine.icon;
            return (
              <div
                key={engine.id}
                onClick={() => onNavigate(engine.id)}
                className="bg-[#131F30] border border-white/[0.08] hover:border-[#10B981]/50 p-5 rounded-2xl cursor-pointer group transition-all duration-200 flex flex-col justify-between hover:bg-[#19263A] hover:shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.08] text-[#10B981] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[#94A3B8] font-semibold">
                      {engine.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#F1F5F9] group-hover:text-[#10B981] transition-colors">
                    {engine.title}
                  </h3>
                  <div className="text-[11px] text-[#06B6D4] font-mono mt-0.5">{engine.subtitle}</div>

                  <p className="text-xs text-[#94A3B8] mt-2.5 leading-relaxed">
                    {engine.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {engine.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#101827] text-[#64748B] border border-white/[0.04]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-[#10B981] group-hover:text-[#34D399]">
                  <span>Launch Engine</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Monitored Industrial Sectors Coverage Grid */}
      <section className="bg-[#101827] border border-white/[0.08] p-6 lg:p-8 rounded-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#F1F5F9]">Monitored Industrial Sectors</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Cross-industry resource exchanges established across 9 foundational manufacturing verticals.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('network')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-semibold text-[#10B981] transition-colors self-start md:self-auto"
          >
            <span>View Full Symbiosis Network</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {sectors.map((s, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate('network')}
              className="p-3.5 rounded-xl bg-[#131F30] border border-white/[0.06] hover:border-white/[0.12] transition-colors flex items-start space-x-3 cursor-pointer group"
            >
              <span className="text-2xl p-2 rounded-lg bg-[#101827] border border-white/[0.06] shrink-0 group-hover:scale-105 transition-transform">
                {s.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#F1F5F9] truncate group-hover:text-[#10B981] transition-colors">{s.name}</h4>
                  <span className="text-[10px] font-mono text-[#10B981] font-semibold">{s.recovery}</span>
                </div>
                <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug line-clamp-2">{s.waste}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}