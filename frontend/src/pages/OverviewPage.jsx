import React, { useState, useEffect } from 'react';
import { 
  BarChart3, TrendingUp, DollarSign, Leaf, Factory, 
  ArrowRight, ShieldCheck, Layers, RefreshCw, AlertCircle, Info 
} from 'lucide-react';
import MetricCard from '../components/MetricCard';
import { api } from '../services/api';

export default function OverviewPage({ onNavigate }) {
  const [metrics, setMetrics] = useState(null);
  const [sectors, setSectors] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [m, s, mat] = await Promise.all([
        api.getOverviewMetrics(),
        api.getSectorDistribution(),
        api.getMaterialDistribution()
      ]);
      setMetrics(m);
      setSectors(s);
      setMaterials(mat);
    } catch (err) {
      console.error('Error loading overview data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !metrics) {
    return (
      <div className="flex items-center justify-center min-h-[450px]">
        <div className="flex flex-col items-center space-y-3">
          <RefreshCw className="w-7 h-7 text-[#10B981] animate-spin" />
          <span className="text-xs text-[#94A3B8] font-mono">Synchronizing Enterprise Telemetry...</span>
        </div>
      </div>
    );
  }

  const maxSectorTons = Math.max(...sectors.map(s => s.total_tons), 1);
  const maxMatTons = Math.max(...materials.map(m => m.total_tons), 1);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Executive Surveillance & Circular Telemetry</h1>
            <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[10px] font-mono font-bold">
              LIVE SCADA
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Surveillance of circular material flows, secondary recovery rates, and net wealth generation across 150 monitored facilities.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={loadData}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] text-[#94A3B8] hover:text-[#F1F5F9] text-xs font-mono border border-white/[0.08] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Telemetry</span>
          </button>
          <button
            onClick={() => onNavigate('simulator')}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#080D18] text-xs font-bold uppercase tracking-wider shadow-md shadow-[#10B981]/20 transition-all"
          >
            <span>Run Scenario</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Demo Telemetry Banner */}
      <div className="p-3 rounded-xl bg-[#101827] border border-white/[0.08] flex items-center justify-between text-xs text-[#94A3B8]">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-[#06B6D4] shrink-0" />
          <span><b>Data Scope:</b> Baseline dataset calibrated to 150 manufacturing sites across 9 industrial sectors. SQLite multi-source integrated engine.</span>
        </div>
        <span className="text-[10px] font-mono text-[#64748B] hidden sm:inline">DATABASE: waste2wealth.db</span>
      </div>

      {/* Top 4 Macro Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Monitored Facilities"
          value="150 Plants"
          subtitle="9 Core Industrial Verticals"
          delta="100% Active"
          isPositive={true}
          icon={Factory}
          color="emerald"
        />
        <MetricCard
          title="Total Waste Generated"
          value={`${(metrics?.total_waste_generated_tons || 1134200).toLocaleString()} t`}
          subtitle="Annualized Manufacturing Run"
          delta="10.2% Waste Rate"
          isPositive={false}
          icon={Layers}
          color="blue"
        />
        <MetricCard
          title="Diverted & Valorized"
          value={`${(metrics?.total_waste_recovered_tons || 514850).toLocaleString()} t`}
          subtitle={`${metrics?.landfill_diversion_rate_pct || 45.4}% Circular Recovery`}
          delta="+12.4% YoY"
          isPositive={true}
          icon={Leaf}
          color="cyan"
        />
        <MetricCard
          title="Net Economic Wealth"
          value={`$${((metrics?.net_economic_wealth_usd || 89500000) / 1000000).toFixed(1)}M`}
          subtitle="Net Circular Surplus"
          delta="+38.4% vs Landfill"
          isPositive={true}
          icon={DollarSign}
          color="amber"
        />
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Avoided Landfill Tipping Fees</div>
            <div className="text-xl font-bold text-[#F1F5F9] mt-0.5">
              ${((metrics?.avoided_disposal_fees_usd || 40831200) / 1000000).toFixed(2)}M
            </div>
            <div className="text-[11px] text-[#10B981] font-mono mt-0.5">Direct Municipal Savings</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06] text-[#10B981]">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Scope 3 GHG Abatement</div>
            <div className="text-xl font-bold text-[#F1F5F9] mt-0.5">
              {(metrics?.carbon_abatement_tons_co2 || 725000).toLocaleString()} tCO₂e
            </div>
            <div className="text-[11px] text-[#06B6D4] font-mono mt-0.5">Avoided Virgin Smelting & Extraction</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06] text-[#06B6D4]">
            <Leaf className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Active Symbiosis Connections</div>
            <div className="text-xl font-bold text-[#F1F5F9] mt-0.5">
              {metrics?.active_symbiosis_links || 600} Bilateral Links
            </div>
            <div className="text-[11px] text-[#F59E0B] font-mono mt-0.5">Cross-Sector Exchange Routes</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06] text-[#F59E0B]">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Charts Grid: Sector Distribution & Material Streams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Generation Chart */}
        <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#F1F5F9]">Waste Generation by Sector</h3>
              <p className="text-[11px] text-[#94A3B8]">Annual byproduct volume and nominal laboratory purity %</p>
            </div>
            <span className="text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/25 px-2 py-0.5 rounded">
              Metric Tons
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {sectors.map((s, idx) => {
              const pct = (s.total_tons / maxSectorTons) * 100;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F1F5F9]">{s.industry_sector}</span>
                    <span className="text-[#94A3B8] font-mono">
                      {s.total_tons.toLocaleString()} t <span className="text-[#10B981] text-[10px]">({s.avg_purity}% purity)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#080D18] rounded-full overflow-hidden border border-white/[0.06]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#10B981] to-[#06B6D4] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Material Category Distribution */}
        <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#F1F5F9]">Material Stream Classification</h3>
              <p className="text-[11px] text-[#94A3B8]">Total volume categorized by physical-chemical family</p>
            </div>
            <span className="text-[10px] font-mono text-[#06B6D4] bg-[#06B6D4]/10 border border-[#06B6D4]/25 px-2 py-0.5 rounded">
              Category Share
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {materials.map((m, idx) => {
              const pct = (m.total_tons / maxMatTons) * 100;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F1F5F9]">{m.material_category}</span>
                    <span className="text-[#94A3B8] font-mono">{m.total_tons.toLocaleString()} Tons</span>
                  </div>
                  <div className="h-2 w-full bg-[#080D18] rounded-full overflow-hidden border border-white/[0.06]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Macroeconomic Circular Waterfall / Balance Sheet */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="border-b border-white/[0.06] pb-3">
          <h3 className="text-sm font-bold text-[#F1F5F9]">Macroeconomic Circular Balance Sheet</h3>
          <p className="text-[11px] text-[#94A3B8]">Consolidated financial ledger yielding $89.5M in net circular economic wealth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">1. Gross Material Revenue</div>
            <div className="text-base font-bold text-[#10B981] mt-1">+$128.5M</div>
            <div className="text-[10px] text-[#64748B] mt-1">Secondary sales value</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">2. Avoided Landfill Fees</div>
            <div className="text-base font-bold text-[#10B981] mt-1">+$40.8M</div>
            <div className="text-[10px] text-[#64748B] mt-1">Avoided municipal tipping</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">3. Processing OPEX</div>
            <div className="text-base font-bold text-[#EF4444] mt-1">-$24.5M</div>
            <div className="text-[10px] text-[#64748B] mt-1">De-watering, shred, melt</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">4. Logistics Freight</div>
            <div className="text-base font-bold text-[#EF4444] mt-1">-$14.5M</div>
            <div className="text-[10px] text-[#64748B] mt-1">Inter-cluster truck & rail</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/35">
            <div className="text-[10px] font-mono text-[#10B981] uppercase font-bold">= Net Wealth Created</div>
            <div className="text-lg font-black text-[#F1F5F9] mt-1">$89.5M</div>
            <div className="text-[10px] text-[#10B981] font-mono mt-1">Annualized surplus</div>
          </div>
        </div>
      </div>
    </div>
  );
}