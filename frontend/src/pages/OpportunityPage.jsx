import React, { useState, useEffect } from 'react';
import { 
  Compass, Filter, ArrowRight, DollarSign, MapPin, 
  Leaf, CheckCircle2, RefreshCw, AlertCircle, Sliders 
} from 'lucide-react';
import { api } from '../services/api';

export default function OpportunityPage({ onNavigate }) {
  const [materials, setMaterials] = useState(['All']);
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [maxRadius, setMaxRadius] = useState(350);
  const [minScore, setMinScore] = useState(60);
  const [minVolume, setMinVolume] = useState(10);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMaterials();
    fetchMatches();
  }, []);

  const loadMaterials = async () => {
    try {
      const mats = await api.getOpportunityMaterials();
      setMaterials(mats);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await api.discoverOpportunities({
        selected_material: selectedMaterial,
        max_radius_km: maxRadius,
        min_compatibility_score: minScore,
        min_volume_tons: minVolume,
        limit: 80
      });
      setMatches(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalWealth = matches.reduce((acc, m) => acc + (m.net_economic_benefit_usd || 0), 0);
  const totalVolume = matches.reduce((acc, m) => acc + (m.quantity_tons || 0), 0);
  const totalCo2 = matches.reduce((acc, m) => acc + (m.co2_abated_tons || 0), 0);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Cross-Industry Opportunity Discovery</h1>
            <span className="px-2 py-0.5 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[#06B6D4] text-[10px] font-mono font-bold">
              BIPARTITE MATCHMAKER
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Autonomous multi-criteria matching: solves supply-demand equations, Haversine logistics tariffs, and circular margin spreads.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={fetchMatches}
            disabled={loading}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#080D18] text-xs font-bold uppercase tracking-wider shadow-md shadow-[#10B981]/20 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Scan Opportunities</span>
          </button>
        </div>
      </div>

      {/* Filter Parameters Bar */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Multi-Criteria Optimization Constraints</span>
          </div>
          <span className="text-[10px] font-mono text-[#64748B]">HAVERSINE LOGISTICS MODEL</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block text-[#94A3B8] font-medium mb-1">Target Material Stream</label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] focus:outline-none focus:border-[#06B6D4]"
            >
              {materials.map((m, idx) => (
                <option key={idx} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Max Transit Radius</span>
              <span className="font-mono text-[#06B6D4] font-bold">{maxRadius} km</span>
            </div>
            <input
              type="range"
              min="25"
              max="650"
              step="25"
              value={maxRadius}
              onChange={(e) => setMaxRadius(parseFloat(e.target.value))}
              className="w-full accent-[#06B6D4] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Min DNA Compatibility</span>
              <span className="font-mono text-[#10B981] font-bold">{minScore} pts</span>
            </div>
            <input
              type="range"
              min="30"
              max="95"
              step="5"
              value={minScore}
              onChange={(e) => setMinScore(parseFloat(e.target.value))}
              className="w-full accent-[#10B981] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Min Batch Tonnage</span>
              <span className="font-mono text-[#F59E0B] font-bold">{minVolume} Tons</span>
            </div>
            <input
              type="range"
              min="5"
              max="200"
              step="5"
              value={minVolume}
              onChange={(e) => setMinVolume(parseFloat(e.target.value))}
              className="w-full accent-[#F59E0B] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Aggregate Match Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Identified Pairings</div>
          <div className="text-2xl font-black text-[#F1F5F9] mt-1">{matches.length} Matches</div>
          <div className="text-[10px] text-[#06B6D4] font-mono mt-0.5">Constraints Satisfied</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Secondary Feedstock</div>
          <div className="text-2xl font-black text-[#10B981] mt-1">{Math.round(totalVolume).toLocaleString()} t</div>
          <div className="text-[10px] text-[#10B981] font-mono mt-0.5">Diverted from Landfill</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Net Value Surplus</div>
          <div className="text-2xl font-black text-[#F59E0B] mt-1">${(totalWealth / 1000).toLocaleString(undefined, { maximumFractionDigits: 0 })}k</div>
          <div className="text-[10px] text-[#F59E0B] font-mono mt-0.5">Annualized Margin Spread</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Scope 3 Abatement</div>
          <div className="text-2xl font-black text-[#3B82F6] mt-1">{Math.round(totalCo2).toLocaleString()} tCO₂e</div>
          <div className="text-[10px] text-[#3B82F6] font-mono mt-0.5">Avoided Extraction Emissions</div>
        </div>
      </div>

      {/* Ranked Recommendations Table */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#F1F5F9]">Ranked Industrial Symbiosis Recommendations</h3>
            <p className="text-[11px] text-[#94A3B8]">Autonomous rankings factoring proximity, volume balance, reverse freight, and circular ROI.</p>
          </div>
          <span className="text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/25">
            {matches.length} Opportunities
          </span>
        </div>

        {matches.length === 0 ? (
          <div className="py-12 text-center text-[#64748B] text-xs">
            No bilateral pairings meet the current constraint thresholds. Try broadening your logistics radius or lowering the minimum DNA score.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono text-[11px]">
                  <th className="py-2.5 px-3">Match ID</th>
                  <th className="py-2.5 px-3">Material Stream</th>
                  <th className="py-2.5 px-3">Generator (Supplier)</th>
                  <th className="py-2.5 px-3">Consumer (Recipient)</th>
                  <th className="py-2.5 px-3">Volume</th>
                  <th className="py-2.5 px-3">Haversine Dist</th>
                  <th className="py-2.5 px-3">DNA Score</th>
                  <th className="py-2.5 px-3">Net Wealth ($)</th>
                  <th className="py-2.5 px-3">CO₂ Offset</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] text-[#94A3B8]">
                {matches.slice(0, 30).map((m, idx) => (
                  <tr key={idx} className="hover:bg-[#101827]/60 transition-colors">
                    <td className="py-2.5 px-3 font-mono text-[#06B6D4] font-semibold">{m.match_id}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#F1F5F9]">{m.material_name}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-[#F1F5F9]">{m.supplier_name}</div>
                      <div className="text-[10px] text-[#64748B]">{m.supplier_industry}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-[#F1F5F9]">{m.consumer_name}</div>
                      <div className="text-[10px] text-[#64748B]">{m.consumer_industry}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#F1F5F9]">{m.quantity_tons} t</td>
                    <td className="py-2.5 px-3 font-mono text-[#94A3B8]">{m.distance_km} km</td>
                    <td className="py-2.5 px-3">
                      <span className={`inline-block px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                        m.compatibility_score >= 80 ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25' : 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/25'
                      }`}>
                        {m.compatibility_score}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#10B981] font-bold">
                      ${m.net_economic_benefit_usd.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[#06B6D4]">
                      {m.co2_abated_tons} t
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}