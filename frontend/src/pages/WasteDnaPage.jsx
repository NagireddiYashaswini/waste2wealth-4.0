import React, { useState, useEffect } from 'react';
import { 
  Dna, Sparkles, CheckCircle2, AlertTriangle, XCircle, 
  Layers, ShieldAlert, Thermometer, Droplet, ArrowRight, BookOpen, RefreshCw, ShieldCheck 
} from 'lucide-react';
import { api } from '../services/api';

export default function WasteDnaPage() {
  const [materialName, setMaterialName] = useState('HDPE (Regrind)');
  const [targetIndustry, setTargetIndustry] = useState('Automobile Manufacturing');
  const [purity, setPurity] = useState(92.0);
  const [moisture, setMoisture] = useState(2.0);
  const [contamination, setContamination] = useState(8.0);
  const [isHazardous, setIsHazardous] = useState('No');
  const [quantity, setQuantity] = useState(85.0);

  const [scoreResult, setScoreResult] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [pathways, setPathways] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profiler');

  useEffect(() => {
    loadCatalogAndPathways();
    computeScore();
  }, []);

  const loadCatalogAndPathways = async () => {
    try {
      const [cat, path] = await Promise.all([
        api.getCatalog(),
        api.getPathways()
      ]);
      setCatalog(cat);
      setPathways(path);
    } catch (err) {
      console.error(err);
    }
  };

  const computeScore = async () => {
    setLoading(true);
    try {
      const res = await api.getDnaScore({
        material_name: materialName,
        target_industry: targetIndustry,
        purity_pct: purity,
        moisture_pct: moisture,
        contamination_pct: contamination,
        is_hazardous: isHazardous
      });
      setScoreResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    computeScore();
  }, [materialName, targetIndustry, purity, moisture, contamination, isHazardous]);

  const score = scoreResult?.composite_compatibility_score || 84;
  const gradeColor = score >= 80 
    ? 'text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10' 
    : (score >= 60 ? 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10' : 'text-[#EF4444] border-[#EF4444]/30 bg-[#EF4444]/10');
  const strokeColor = score >= 80 ? '#10B981' : (score >= 60 ? '#F59E0B' : '#EF4444');

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-4 border-b border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Industrial Waste DNA Engine</h1>
              <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[10px] font-mono font-bold">
                PHYSICAL-CHEMICAL ASSAYS
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Multi-parameter material fingerprinting: evaluates purity, thermodynamic tolerance, and contamination to score cross-industry circular compatibility.
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-xs text-[#94A3B8] self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#06B6D4]" />
            <span className="font-mono text-[11px]">Zero Computer Vision • Chemical Assay Standard</span>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex space-x-2 mt-5">
          <button
            onClick={() => setActiveTab('profiler')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
              activeTab === 'profiler' 
                ? 'bg-[#10B981] text-[#080D18]' 
                : 'bg-[#131F30] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
            }`}
          >
            🧪 Interactive Assay Profiler & Scorer
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
              activeTab === 'catalog' 
                ? 'bg-[#10B981] text-[#080D18]' 
                : 'bg-[#131F30] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
            }`}
          >
            📚 Standard Material Database ({catalog.length || 60} Reference Specs)
          </button>
        </div>
      </div>

      {activeTab === 'profiler' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5 p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <h3 className="text-sm font-bold text-[#F1F5F9]">
                Material Assay Input
              </h3>
              <span className="text-[10px] text-[#64748B] font-mono">SCADA / Lab Sheet Entry</span>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[#94A3B8] font-medium mb-1">Pre-Configured Material Variant</label>
                <select
                  value={materialName}
                  onChange={(e) => setMaterialName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] focus:outline-none focus:border-[#10B981] font-medium"
                >
                  <option value="HDPE (Regrind)">HDPE (Regrind) - Polymers</option>
                  <option value="PET (Flakes)">PET (Flakes) - Polymers</option>
                  <option value="PP (Copolymer)">PP (Copolymer) - Polymers</option>
                  <option value="Aluminium Scrap (Al 6061)">Aluminium Scrap (Al 6061) - Non-Ferrous</option>
                  <option value="Copper Offcuts (Wire)">Copper Offcuts (Wire) - Non-Ferrous</option>
                  <option value="Blast Furnace Slag (GGBS)">Blast Furnace Slag (GGBS) - Mineral</option>
                  <option value="Fly Ash (Class F)">Fly Ash (Class F) - Mineral</option>
                  <option value="Heavy Melting Steel Scrap (HMS 1)">Heavy Melting Steel Scrap (HMS 1) - Ferrous</option>
                  <option value="Corrugated Cardboard OCC">Corrugated Cardboard OCC - Fibrous</option>
                  <option value="Cotton Comber Noil">Cotton Comber Noil - Textile</option>
                  <option value="Spent Brewers Grain">Spent Brewers Grain - Biomass</option>
                  <option value="Spent Ethanol Solvents">Spent Ethanol Solvents - Solvents</option>
                </select>
              </div>

              <div>
                <label className="block text-[#94A3B8] font-medium mb-1">Target Consumer Industry Sector</label>
                <select
                  value={targetIndustry}
                  onChange={(e) => setTargetIndustry(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] focus:outline-none focus:border-[#10B981] font-medium"
                >
                  <option value="Automobile Manufacturing">Automobile Manufacturing</option>
                  <option value="Cement Manufacturing">Cement Manufacturing</option>
                  <option value="Steel Manufacturing">Steel Manufacturing</option>
                  <option value="Plastic Manufacturing">Plastic Manufacturing</option>
                  <option value="Textile Manufacturing">Textile Manufacturing</option>
                  <option value="Paper Manufacturing">Paper Manufacturing</option>
                  <option value="Chemical Manufacturing">Chemical Manufacturing</option>
                  <option value="Food Processing">Food Processing</option>
                  <option value="Electronics Manufacturing">Electronics Manufacturing</option>
                </select>
              </div>

              {/* Sliders */}
              <div className="space-y-3.5 pt-2 border-t border-white/[0.06]">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#94A3B8] font-medium">Nominal Material Purity (%)</span>
                    <span className="font-mono text-[#10B981] font-bold">{purity}%</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="99.5"
                    step="0.5"
                    value={purity}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setPurity(val);
                      setContamination(Math.round((100 - val) * 10) / 10);
                    }}
                    className="w-full accent-[#10B981] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#94A3B8] font-medium">Foreign Contaminant Burden (%)</span>
                    <span className="font-mono text-[#F59E0B] font-bold">{contamination}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="45"
                    step="0.5"
                    value={contamination}
                    onChange={(e) => setContamination(parseFloat(e.target.value))}
                    className="w-full accent-[#F59E0B] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#94A3B8] font-medium">Moisture Content (%)</span>
                    <span className="font-mono text-[#06B6D4] font-bold">{moisture}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="35"
                    step="0.5"
                    value={moisture}
                    onChange={(e) => setMoisture(parseFloat(e.target.value))}
                    className="w-full accent-[#06B6D4] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Tonnage & Hazard */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[#94A3B8] font-medium mb-1">Batch Tonnage</label>
                  <input
                    type="number"
                    min="1"
                    max="5000"
                    value={quantity}
                    onChange={(e) => setQuantity(parseFloat(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] font-mono text-xs focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label className="block text-[#94A3B8] font-medium mb-1">Hazardous Class</label>
                  <select
                    value={isHazardous}
                    onChange={(e) => setIsHazardous(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] text-xs focus:outline-none focus:border-[#10B981]"
                  >
                    <option value="No">No (Non-Hazardous)</option>
                    <option value="Yes">Yes (Hazardous Class)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Verdict Card */}
            <div className="p-6 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-xl relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Circular Score Visualizer */}
                <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="58"
                      stroke="#101827"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="58"
                      stroke={strokeColor}
                      strokeWidth="10"
                      strokeDasharray="364"
                      strokeDashoffset={364 - (364 * score) / 100}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-[#F1F5F9] tracking-tight">{score}</span>
                    <span className="text-[10px] text-[#64748B] font-mono uppercase">/ 100 DNA</span>
                  </div>
                </div>

                {/* Score Details */}
                <div className="space-y-2 text-center md:text-left flex-1">
                  <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono border ${gradeColor}`}>
                    {score >= 80 ? <CheckCircle2 className="w-3.5 h-3.5" /> : (score >= 60 ? <AlertTriangle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />)}
                    <span>{scoreResult?.grade || 'Grade A: Direct Industrial Feed'}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#F1F5F9]">
                    {materialName} → {targetIndustry}
                  </h3>

                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    <strong className="text-[#F1F5F9]">Recommendation:</strong> {scoreResult?.recommendation}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-2 text-[11px] text-[#94A3B8] font-mono">
                    <span className="bg-[#101827] px-2 py-0.5 rounded border border-white/[0.06]">
                      Standard ID: {scoreResult?.standard_material_id || 'MAT-POLY-HDPE'}
                    </span>
                    <span className="bg-[#101827] px-2 py-0.5 rounded border border-white/[0.06]">
                      Tonnage: {quantity} Tons
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Component Attributes Breakdown */}
            <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
              <h4 className="text-xs font-mono font-bold text-[#94A3B8] uppercase tracking-wider">
                Assay Attribute Factor Breakdown
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8] flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Chemical Base Alignment</span>
                    </span>
                    <span className="font-mono text-[#10B981] font-bold">{scoreResult?.component_breakdown?.base_chemical_physical_match || 88}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#080D18] rounded-full overflow-hidden">
                    <div className="h-full bg-[#10B981] rounded-full" style={{ width: `${scoreResult?.component_breakdown?.base_chemical_physical_match || 88}%` }}></div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8] flex items-center space-x-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
                      <span>Purity & Contamination</span>
                    </span>
                    <span className="font-mono text-[#06B6D4] font-bold">{scoreResult?.component_breakdown?.purity_contamination_factor || 88}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#080D18] rounded-full overflow-hidden">
                    <div className="h-full bg-[#06B6D4] rounded-full" style={{ width: `${scoreResult?.component_breakdown?.purity_contamination_factor || 88}%` }}></div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8] flex items-center space-x-1.5">
                      <Droplet className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>Moisture Tolerance</span>
                    </span>
                    <span className="font-mono text-[#3B82F6] font-bold">{scoreResult?.component_breakdown?.moisture_tolerance_factor || 84}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#080D18] rounded-full overflow-hidden">
                    <div className="h-full bg-[#3B82F6] rounded-full" style={{ width: `${scoreResult?.component_breakdown?.moisture_tolerance_factor || 84}%` }}></div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8] flex items-center space-x-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Regulatory Hazard Safety</span>
                    </span>
                    <span className="font-mono text-[#F59E0B] font-bold">{scoreResult?.component_breakdown?.hazard_compliance_factor || 100}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#080D18] rounded-full overflow-hidden">
                    <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: `${scoreResult?.component_breakdown?.hazard_compliance_factor || 100}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Catalog Tab */
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
            <div className="border-b border-white/[0.06] pb-3">
              <h3 className="text-sm font-bold text-[#F1F5F9]">Curated Material Engineering Standards</h3>
              <p className="text-xs text-[#94A3B8]">Reference specifications calibrated against Ashby selection charts, Plastics Europe, and EU BAT guidelines.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono text-[11px]">
                    <th className="py-2.5 px-3">Standard Code</th>
                    <th className="py-2.5 px-3">Material Name</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Density (g/cm³)</th>
                    <th className="py-2.5 px-3">Melting Point (°C)</th>
                    <th className="py-2.5 px-3">Calorific (MJ/kg)</th>
                    <th className="py-2.5 px-3">Virgin Market ($/t)</th>
                    <th className="py-2.5 px-3">Embodied CO₂</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04] font-mono text-[#94A3B8]">
                  {catalog.slice(0, 25).map((m, idx) => (
                    <tr key={idx} className="hover:bg-[#101827]/60 transition-colors">
                      <td className="py-2.5 px-3 text-[#06B6D4] font-semibold">{m.standard_code}</td>
                      <td className="py-2.5 px-3 font-medium text-[#F1F5F9]">{m.material_name}</td>
                      <td className="py-2.5 px-3 text-[#94A3B8]">{m.category}</td>
                      <td className="py-2.5 px-3">{m.density_g_cm3}</td>
                      <td className="py-2.5 px-3">{m.melting_temperature_c}°C</td>
                      <td className="py-2.5 px-3">{m.calorific_value_mj_kg}</td>
                      <td className="py-2.5 px-3 text-[#10B981] font-bold">${m.virgin_market_ref_usd_ton}</td>
                      <td className="py-2.5 px-3">{m.embodied_carbon_kg_co2_kg} kg</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}