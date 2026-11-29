import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Activity, AlertTriangle, Thermometer, RefreshCw, Sliders, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export default function DigitalTwinPage() {
  const [factories, setFactories] = useState([]);
  const [selectedFactoryId, setSelectedFactoryId] = useState('FACT-001');
  const [loadAdjustment, setLoadAdjustment] = useState(0);
  const [statusOverride, setStatusOverride] = useState('Running');
  const [liveState, setLiveState] = useState(null);
  const [telemetryHistory, setTelemetryHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFactories();
  }, []);

  const loadFactories = async () => {
    try {
      const res = await api.getDtFactories();
      setFactories(res);
      if (res.length > 0) {
        setSelectedFactoryId(res[0].factory_id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedFactoryId) {
      simulateTick();
      loadTelemetryHistory();
    }
  }, [selectedFactoryId, loadAdjustment, statusOverride]);

  const simulateTick = async () => {
    setLoading(true);
    try {
      const res = await api.simulateDtTick({
        factory_id: selectedFactoryId,
        load_adjustment_pct: loadAdjustment,
        status_override: statusOverride
      });
      setLiveState(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadTelemetryHistory = async () => {
    try {
      const hist = await api.getDtTelemetry(selectedFactoryId);
      setTelemetryHistory(hist);
    } catch (err) {
      console.error(err);
    }
  };

  const selectedFactory = factories.find(f => f.factory_id === selectedFactoryId) || factories[0];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Digital Twin SCADA Telemetry</h1>
            <span className="px-2 py-0.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#3B82F6] text-[10px] font-mono font-bold">
              CYBER-PHYSICAL MIRROR
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Simulated industrial sensor telemetry: monitors power demand, thermal profile, and dynamic scrap output velocity.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-[#101827] border border-white/[0.08] px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-[#10B981] live-indicator"></span>
          <span className="text-[11px] text-[#10B981] font-mono font-semibold">SCADA LINK ACTIVE</span>
        </div>
      </div>

      {/* Factory Selector & Plant Overview */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <label className="text-xs text-[#94A3B8] font-medium font-mono">Select Monitored Factory:</label>
          <select
            value={selectedFactoryId}
            onChange={(e) => setSelectedFactoryId(e.target.value)}
            className="w-full md:w-80 px-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] text-xs font-semibold focus:outline-none focus:border-[#3B82F6]"
          >
            {factories.slice(0, 40).map((f) => (
              <option key={f.factory_id} value={f.factory_id}>
                {f.factory_id} - {f.factory_name} ({f.industry_sector})
              </option>
            ))}
          </select>
        </div>

        {selectedFactory && (
          <div className="flex flex-wrap gap-2.5 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <span className="text-[#64748B] text-[10px]">SECTOR: </span>
              <span className="text-[#F1F5F9] font-bold">{selectedFactory.industry_sector}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <span className="text-[#64748B] text-[10px]">CLUSTER: </span>
              <span className="text-[#F1F5F9] font-bold">{selectedFactory.cluster_location}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <span className="text-[#64748B] text-[10px]">CAPACITY: </span>
              <span className="text-[#10B981] font-bold">{selectedFactory.annual_production_capacity_tons?.toLocaleString()} t/yr</span>
            </div>
          </div>
        )}
      </div>

      {/* Cyber-Physical Simulation Controls */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider border-b border-white/[0.06] pb-3">
          <Sliders className="w-4 h-4 text-[#06B6D4]" />
          <span>Dynamic Machine Operating Telemetry Tuning</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div>
            <div className="flex justify-between text-[#94A3B8] font-medium mb-1">
              <span>Dynamic Production Load Adjustment</span>
              <span className="font-mono text-[#06B6D4] font-bold">{loadAdjustment}%</span>
            </div>
            <input
              type="range"
              min="-50"
              max="50"
              step="5"
              value={loadAdjustment}
              onChange={(e) => setLoadAdjustment(parseFloat(e.target.value))}
              className="w-full accent-[#06B6D4] h-1.5 bg-[#101827] rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-[#94A3B8] font-medium mb-1">Operating Status Override</label>
            <div className="flex space-x-2">
              {['Running', 'Idle', 'Maintenance'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusOverride(s)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                    statusOverride === s 
                      ? 'bg-[#10B981] text-[#080D18] shadow-md font-bold' 
                      : 'bg-[#101827] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Cyber-Physical Sensor Readings */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase flex items-center justify-center space-x-1">
            <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Active Power</span>
          </div>
          <div className="text-xl font-black text-[#F1F5F9] mt-1">
            {liveState?.active_power_kw?.toLocaleString() || 1450} <span className="text-xs font-normal">kW</span>
          </div>
          <div className="text-[10px] text-[#F59E0B] font-mono mt-0.5">Electrical Load</div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase flex items-center justify-center space-x-1">
            <Activity className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Power Factor</span>
          </div>
          <div className="text-xl font-black text-[#10B981] mt-1">
            {liveState?.power_factor || 0.96}
          </div>
          <div className="text-[10px] text-[#10B981] font-mono mt-0.5">Ratio (cos φ)</div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase flex items-center justify-center space-x-1">
            <Thermometer className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Core Temp</span>
          </div>
          <div className="text-xl font-black text-[#F1F5F9] mt-1">
            {liveState?.machine_core_temperature_c || 64}°C
          </div>
          <div className="text-[10px] text-[#10B981] font-mono mt-0.5">Thermal Envelope OK</div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase flex items-center justify-center space-x-1">
            <Cpu className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Scrap Output</span>
          </div>
          <div className="text-xl font-black text-[#06B6D4] mt-1">
            {liveState?.real_time_waste_gen_tons_hr || 0.406} <span className="text-xs font-normal">t/hr</span>
          </div>
          <div className="text-[10px] text-[#06B6D4] font-mono mt-0.5">Byproduct Generation</div>
        </div>

        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center col-span-2 md:col-span-1">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Carbon Intensity</span>
          </div>
          <div className="text-xl font-black text-[#F1F5F9] mt-1">
            {liveState?.carbon_emissions_kg_co2_hr || 1044} <span className="text-xs font-normal">kg/hr</span>
          </div>
          <div className="text-[10px] text-[#3B82F6] font-mono mt-0.5">Grid Factor (0.72)</div>
        </div>
      </div>

      {/* Historical Telemetry Stream Table */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="border-b border-white/[0.06] pb-3">
          <h3 className="text-sm font-bold text-[#F1F5F9]">Chronological SCADA Telemetry Stream</h3>
          <p className="text-xs text-[#94A3B8]">Hourly IoT sensor records showing operating states, electrical load, and thermal characteristics.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono text-[11px]">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Active Power (kW)</th>
                <th className="py-2.5 px-3">Power Factor</th>
                <th className="py-2.5 px-3">Core Temp (°C)</th>
                <th className="py-2.5 px-3">Real-Time Scrap (t/hr)</th>
                <th className="py-2.5 px-3">Sensor Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] font-mono text-[#94A3B8]">
              {telemetryHistory.slice(0, 15).map((t, idx) => (
                <tr key={idx} className="hover:bg-[#101827]/60 transition-colors">
                  <td className="py-2.5 px-3 text-[#64748B]">{t.timestamp?.replace('T', ' ').slice(0, 19)}</td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.machine_operating_status === 'Running' 
                        ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25' 
                        : 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/25'
                    }`}>
                      {t.machine_operating_status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-[#F1F5F9]">{t.active_power_kw} kW</td>
                  <td className="py-2.5 px-3">{t.power_factor}</td>
                  <td className="py-2.5 px-3">{t.machine_core_temperature_c}°C</td>
                  <td className="py-2.5 px-3 text-[#06B6D4]">{t.real_time_waste_gen_tons_hr} t/hr</td>
                  <td className="py-2.5 px-3 text-[#10B981]">Nominal</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}