import React, { useState, useEffect } from 'react';
import { BrainCircuit, Award, BarChart2, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { api } from '../services/api';

export default function ModelPerformancePage() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    setLoading(true);
    try {
      const res = await api.getMlMetrics();
      setMetrics(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const regBenchmarks = metrics?.regression_benchmarks || {};
  const featImportances = metrics?.top_feature_importances || {};
  const clustering = metrics?.clustering_evaluation || {};

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-4 border-b border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">AI Validation & Model Metrics</h1>
              <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[10px] font-mono font-bold">
                EMPIRICAL BENCHMARKING
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Rigorous model evaluation: supervised regression algorithms for secondary market valuation and unsupervised spatial clustering.
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-xs text-[#94A3B8] self-start md:self-auto font-mono text-[11px]">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Strict Cross-Validation Pipelines</span>
          </div>
        </div>
      </div>

      {/* Champion Model Banner */}
      <div className="p-6 rounded-2xl bg-[#131F30] border border-[#10B981]/30 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0 border border-[#10B981]/30">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-[#10B981] uppercase tracking-wider font-semibold">Champion Valuation Model</div>
            <h3 className="text-lg font-bold text-[#F1F5F9] mt-0.5">{metrics?.champion_valuation_model || 'Random Forest Regressor'}</h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">Ensemble of 120 decorrelated decision trees with max depth 12.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-center font-mono">
          <div className="px-4 py-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-xl font-black text-[#10B981]">0.9677</div>
            <div className="text-[10px] text-[#94A3B8] mt-0.5">R² Goodness-of-Fit</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-xl font-black text-[#06B6D4]">$87.71</div>
            <div className="text-[10px] text-[#94A3B8] mt-0.5">Mean Abs Error (MAE)</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#101827] border border-white/[0.06]">
            <div className="text-xl font-black text-[#F59E0B]">0.9632</div>
            <div className="text-[10px] text-[#94A3B8] mt-0.5">5-Fold CV R² Mean</div>
          </div>
        </div>
      </div>

      {/* Regression Benchmarking Table */}
      <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
        <div className="border-b border-white/[0.06] pb-3">
          <h3 className="text-sm font-bold text-[#F1F5F9]">Algorithm Benchmark Comparison (Test Set Partition)</h3>
          <p className="text-xs text-[#94A3B8]">Evaluation on held-out 20% test partition (200 quotation records).</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono text-[11px]">
                <th className="py-2.5 px-3">Model Architecture</th>
                <th className="py-2.5 px-3">R² Score</th>
                <th className="py-2.5 px-3">5-Fold Cross-Val R²</th>
                <th className="py-2.5 px-3">MAE ($/ton)</th>
                <th className="py-2.5 px-3">RMSE ($/ton)</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] font-mono text-[#94A3B8]">
              {Object.entries(regBenchmarks).map(([name, m], idx) => (
                <tr key={idx} className={name.includes('Random Forest') ? 'bg-[#10B981]/10 text-[#F1F5F9]' : 'hover:bg-[#101827]/60'}>
                  <td className="py-2.5 px-3 font-semibold text-[#F1F5F9] flex items-center space-x-2">
                    {name.includes('Random Forest') && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />}
                    <span>{name}</span>
                  </td>
                  <td className="py-2.5 px-3 text-[#10B981] font-bold">{m.R2_Score}</td>
                  <td className="py-2.5 px-3 text-[#06B6D4]">{m.CV_R2_Mean}</td>
                  <td className="py-2.5 px-3">${m.MAE_usd}</td>
                  <td className="py-2.5 px-3">${m.RMSE_usd}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                      name.includes('Random Forest') 
                        ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 font-bold' 
                        : 'bg-white/[0.05] text-[#64748B]'
                    }`}>
                      {name.includes('Random Forest') ? 'Champion Regressor' : 'Baseline Reference'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Importances & K-Means Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Importances */}
        <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
          <div className="border-b border-white/[0.06] pb-3">
            <h3 className="text-sm font-bold text-[#F1F5F9]">Top Feature Importances (Gini Impurity)</h3>
            <p className="text-xs text-[#94A3B8]">Relative contribution of predictors in the champion Random Forest model.</p>
          </div>

          <div className="space-y-3 pt-1">
            {Object.entries(featImportances).map(([feat, imp], idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#94A3B8]">{feat}</span>
                  <span className="text-[#10B981] font-bold">{(imp * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 w-full bg-[#080D18] rounded-full overflow-hidden border border-white/[0.06]">
                  <div 
                    className="h-full bg-gradient-to-r from-[#10B981] to-[#06B6D4] rounded-full transition-all duration-500" 
                    style={{ width: `${imp * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spatial Clustering (K-Means) */}
        <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
          <div className="border-b border-white/[0.06] pb-3">
            <h3 className="text-sm font-bold text-[#F1F5F9]">Facility Clustering & Regional Hubs (K-Means)</h3>
            <p className="text-xs text-[#94A3B8]">Unsupervised partitioning of 150 plants across geographic coordinates and electrical power demand.</p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1 font-mono text-center">
            <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <div className="text-xl font-black text-[#F1F5F9]">{clustering.k_clusters || 6}</div>
              <div className="text-[10px] text-[#94A3B8] mt-0.5">Optimal Hubs (k)</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <div className="text-xl font-black text-[#06B6D4]">{clustering.silhouette_score || 0.4046}</div>
              <div className="text-[10px] text-[#94A3B8] mt-0.5">Silhouette Score</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#101827] border border-white/[0.06]">
              <div className="text-xl font-black text-[#F59E0B]">{clustering.inertia || 158.6}</div>
              <div className="text-[10px] text-[#94A3B8] mt-0.5">Inertia (WCSS)</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#101827] border border-white/[0.06] text-xs text-[#94A3B8] leading-relaxed mt-4">
            <ShieldCheck className="w-4 h-4 text-[#10B981] inline mr-1" />
            <strong className="text-[#F1F5F9]">Data Leakage Prevention:</strong> To prevent optimistic estimation, all feature scalers (`StandardScaler`) and categorical encoders (`OneHotEncoder`) were fit strictly within cross-validation train folds via Scikit-Learn `Pipeline` constructs.
          </div>
        </div>
      </div>
    </div>
  );
}