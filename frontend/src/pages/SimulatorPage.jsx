import React, { useState, useEffect } from 'react';
import { 
  Sliders, Play, RefreshCw, AlertTriangle, ArrowUpRight, 
  ArrowDownRight, CheckCircle2, TrendingUp, Sparkles, DollarSign, Layers 
} from 'lucide-react';
import { api } from '../services/api';

export default function SimulatorPage() {
  const [productionMult, setProductionMult] = useState(1.0);
  const [wasteMult, setWasteMult] = useState(1.0);
  const [transportMult, setTransportMult] = useState(1.0);
  const [procMult, setProcMult] = useState(1.0);
  const [demandMult, setDemandMult] = useState(1.0);
  const [subsidy, setSubsidy] = useState(0);
  const [excludedFactory, setExcludedFactory] = useState('None');
  const [carbonTax, setCarbonTax] = useState(0);

  const [simResults, setSimResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    executeSimulation();
  }, [productionMult, wasteMult, transportMult, procMult, demandMult, subsidy, excludedFactory, carbonTax]);

  const executeSimulation = async () => {
    setLoading(true);
    try {
      const res = await api.runSimulator({
        production_multiplier: productionMult,
        waste_rate_multiplier: wasteMult,
        transport_cost_multiplier: transportMult,
        processing_cost_multiplier: procMult,
        recycled_demand_multiplier: demandMult,
        circular_subsidy_usd_ton: subsidy,
        excluded_factory_id: excludedFactory,
        carbon_tax_usd_ton: carbonTax
      });
      setSimResults(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (preset) => {
    if (preset === 'prod30') {
      setProductionMult(1.30);
      setWasteMult(1.0);
      setTransportMult(1.0);
      setDemandMult(1.15);
      setSubsidy(0);
      setExcludedFactory('None');
    } else if (preset === 'freight20') {
      setProductionMult(1.0);
      setWasteMult(1.0);
      setTransportMult(1.20);
      setDemandMult(1.0);
      setSubsidy(0);
      setExcludedFactory('None');
    } else if (preset === 'demand2x') {
      setProductionMult(1.10);
      setWasteMult(1.0);
      setTransportMult(1.0);
      setDemandMult(2.0);
      setSubsidy(15);
      setExcludedFactory('None');
    } else if (preset === 'outage') {
      setProductionMult(0.92);
      setWasteMult(1.0);
      setTransportMult(1.05);
      setDemandMult(0.9);
      setSubsidy(0);
      setExcludedFactory('FACT-001');
    } else if (preset === 'subsidy') {
      setProductionMult(1.05);
      setWasteMult(1.0);
      setTransportMult(0.95);
      setDemandMult(1.5);
      setSubsidy(25);
      setExcludedFactory('None');
    } else if (preset === 'reset') {
      setProductionMult(1.0);
      setWasteMult(1.0);
      setTransportMult(1.0);
      setProcMult(1.0);
      setDemandMult(1.0);
      setSubsidy(0);
      setExcludedFactory('None');
      setCarbonTax(0);
    }
  };

  const base = simResults?.baseline;
  const sim = simResults?.simulated;
  const deltas = simResults?.deltas || {};
  const pcts = simResults?.pct_changes || {};

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-4 border-b border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">What-If Scenario Simulator</h1>
              <span className="px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#F59E0B] text-[10px] font-mono font-bold">
                SIGNATURE STRESS-TEST ENGINE
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Dynamic circular macroeconomic stress-testing: simulate production expansion, diesel freight tariffs, plant outages, and circular subsidies.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => applyPreset('reset')}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] text-[#94A3B8] hover:text-[#F1F5F9] text-xs font-mono border border-white/[0.08] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Baseline</span>
            </button>
          </div>
        </div>

        {/* Preset Buttons */}
        <div className="flex flex-wrap gap-2 pt-4">
          <span className="text-xs text-[#94A3B8] font-mono self-center mr-1">Quick Presets:</span>
          <button 
            onClick={() => applyPreset('prod30')}
            className="px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-medium text-[#10B981] hover:border-[#10B981]/50 transition-colors"
          >
            🏭 Production +30%
          </button>
          <button 
            onClick={() => applyPreset('freight20')}
            className="px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-medium text-[#EF4444] hover:border-[#EF4444]/50 transition-colors"
          >
            🚚 Freight Inflation +20%
          </button>
          <button 
            onClick={() => applyPreset('demand2x')}
            className="px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-medium text-[#06B6D4] hover:border-[#06B6D4]/50 transition-colors"
          >
            ♻️ Recycled Demand 2x
          </button>
          <button 
            onClick={() => applyPreset('outage')}
            className="px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-medium text-[#F59E0B] hover:border-[#F59E0B]/50 transition-colors"
          >
            ⚠️ Anchor Plant Outage
          </button>
          <button 
            onClick={() => applyPreset('subsidy')}
            className="px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] border border-white/[0.08] text-xs font-medium text-[#A855F7] hover:border-[#A855F7]/50 transition-colors"
          >
            💵 Circular Subsidy $25/t
          </button>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-5">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider border-b border-white/[0.06] pb-3">
          <Sliders className="w-4 h-4 text-[#F59E0B]" />
          <span>Macroeconomic & Operational Control Sliders</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Production Scale</span>
              <span className="font-mono text-[#10B981] font-bold">{productionMult}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.05"
              value={productionMult}
              onChange={(e) => setProductionMult(parseFloat(e.target.value))}
              className="w-full accent-[#10B981] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Throughput Rate</div>
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Freight Tariff Factor</span>
              <span className="font-mono text-[#EF4444] font-bold">{transportMult}x</span>
            </div>
            <input
              type="range"
              min="0.7"
              max="2.0"
              step="0.05"
              value={transportMult}
              onChange={(e) => setTransportMult(parseFloat(e.target.value))}
              className="w-full accent-[#EF4444] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Diesel & Rail Tariff</div>
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Secondary Demand</span>
              <span className="font-mono text-[#06B6D4] font-bold">{demandMult}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={demandMult}
              onChange={(e) => setDemandMult(parseFloat(e.target.value))}
              className="w-full accent-[#06B6D4] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Market Absorption</div>
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Circular Subsidy ($/t)</span>
              <span className="font-mono text-[#A855F7] font-bold">${subsidy}</span>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              step="5"
              value={subsidy}
              onChange={(e) => setSubsidy(parseFloat(e.target.value))}
              className="w-full accent-[#A855F7] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
            <div className="text-[10px] text-[#64748B] font-mono mt-1">Incentive Credit</div>
          </div>
        </div>

        {/* Secondary Parameter Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/[0.06] text-xs">
          <div>
            <label className="block text-[#94A3B8] font-medium mb-1">Simulate Facility Outage</label>
            <select
              value={excludedFactory}
              onChange={(e) => setExcludedFactory(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] text-xs focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="None">None (All 150 Plants Active)</option>
              <option value="FACT-001">FACT-001 (Anchor Steel Complex)</option>
              <option value="FACT-002">FACT-002 (Automotive Stamping Unit)</option>
              <option value="FACT-003">FACT-003 (Cement Processing Plant)</option>
              <option value="FACT-004">FACT-004 (Chemical Distillation Plant)</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Carbon Tax Rate ($/tCO₂e)</span>
              <span className="font-mono text-[#10B981] font-bold">${carbonTax}</span>
            </div>
            <input
              type="range"
              min="0"
              max="60"
              step="5"
              value={carbonTax}
              onChange={(e) => setCarbonTax(parseFloat(e.target.value))}
              className="w-full accent-[#10B981] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Waste Generation Factor</span>
              <span className="font-mono text-[#F1F5F9] font-bold">{wasteMult}x</span>
            </div>
            <input
              type="range"
              min="0.7"
              max="1.5"
              step="0.05"
              value={wasteMult}
              onChange={(e) => setWasteMult(parseFloat(e.target.value))}
              className="w-full accent-[#3B82F6] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Automated Narrative Analysis Box */}
      <div className="p-4 rounded-xl bg-[#131F30] border border-[#06B6D4]/30 shadow-lg flex items-start space-x-3">
        <div className="p-2 rounded-lg bg-[#06B6D4]/10 border border-[#06B6D4]/25 text-[#06B6D4] shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-xs">
          <div className="font-mono font-bold text-[#06B6D4] uppercase tracking-wide">Autonomous Circular Stress-Test Narrative:</div>
          <p className="text-[#F1F5F9] mt-1 leading-relaxed">
            {simResults?.narrative_summary || 'Baseline operational parameters loaded from SQLite.'}
          </p>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Total Waste Generated</div>
          <div className="text-2xl font-black text-[#F1F5F9] mt-1">
            {Math.round(sim?.total_waste_generated_tons || 0).toLocaleString()} t
          </div>
          <div className="flex items-center space-x-1 text-[11px] mt-1 text-[#64748B] font-mono">
            <span>Base: {Math.round(base?.total_waste_generated_tons || 0).toLocaleString()} t</span>
            <span className={`font-bold ml-1 ${deltas.total_waste_generated_tons >= 0 ? 'text-[#F59E0B]' : 'text-[#10B981]'}`}>
              ({pcts.total_waste_generated_tons >= 0 ? '+' : ''}{pcts.total_waste_generated_tons}%)
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Diverted / Valorized Volume</div>
          <div className="text-2xl font-black text-[#10B981] mt-1">
            {Math.round(sim?.total_waste_recovered_tons || 0).toLocaleString()} t
          </div>
          <div className="flex items-center space-x-1 text-[11px] mt-1 text-[#64748B] font-mono">
            <span>Base: {Math.round(base?.total_waste_recovered_tons || 0).toLocaleString()} t</span>
            <span className="text-[#10B981] font-bold ml-1">
              ({sim?.landfill_diversion_rate_pct || 45.4}% rate)
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Net Wealth Created</div>
          <div className="text-2xl font-black text-[#F59E0B] mt-1">
            ${((sim?.net_economic_wealth_usd || 0) / 1000000).toFixed(1)}M
          </div>
          <div className="flex items-center space-x-1 text-[11px] mt-1 text-[#64748B] font-mono">
            <span>Base: ${((base?.net_economic_wealth_usd || 0) / 1000000).toFixed(1)}M</span>
            <span className={`font-bold ml-1 ${deltas.net_economic_wealth_usd >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
              ({pcts.net_economic_wealth_usd >= 0 ? '+' : ''}{pcts.net_economic_wealth_usd}%)
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Transportation Freight Outlay</div>
          <div className="text-2xl font-black text-[#EF4444] mt-1">
            ${((sim?.total_transport_cost_usd || 0) / 1000000).toFixed(2)}M
          </div>
          <div className="flex items-center space-x-1 text-[11px] mt-1 text-[#64748B] font-mono">
            <span>Base: ${((base?.total_transport_cost_usd || 0) / 1000000).toFixed(2)}M</span>
            <span className="text-[#EF4444] font-bold ml-1">
              ({transportMult}x tariff)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}