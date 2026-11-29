import React, { useState, useEffect } from 'react';
import { Database, Download, FileText, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function DatasetExplorerPage() {
  const [provenance, setProvenance] = useState([]);
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState('factories');
  const [tableData, setTableData] = useState({ data: [], total_records: 0 });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('browser');

  useEffect(() => {
    loadProvenanceAndTables();
  }, []);

  const loadProvenanceAndTables = async () => {
    try {
      const [prov, tbls] = await Promise.all([
        api.getProvenance(),
        api.getTables()
      ]);
      setProvenance(prov);
      setTables(tbls);
      if (tbls.length > 0) {
        setSelectedTable(tbls[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedTable) {
      loadTableRows();
    }
  }, [selectedTable]);

  const loadTableRows = async () => {
    setLoading(true);
    try {
      const res = await api.getTableData(selectedTable, 50, 0);
      setTableData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCsv = () => {
    if (!tableData.data || tableData.data.length === 0) return;
    const keys = Object.keys(tableData.data[0]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [keys.join(","), ...tableData.data.map(row => keys.map(k => `"${row[k] ?? ''}"`).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${selectedTable}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-4 border-b border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Data Catalog & Provenance</h1>
              <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[10px] font-mono font-bold">
                DATA GOVERNANCE & TRANSPARENCY
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Transparent metadata tracking: distinguishes real public benchmarks, curated engineering reference tables, and synthetic industrial records.
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-xs text-[#94A3B8] self-start md:self-auto font-mono text-[11px]">
            <ShieldCheck className="w-4 h-4 text-[#06B6D4]" />
            <span>SQLite Embedded Database Engine</span>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex space-x-2 mt-5">
          <button
            onClick={() => setActiveTab('browser')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
              activeTab === 'browser' 
                ? 'bg-[#10B981] text-[#080D18]' 
                : 'bg-[#131F30] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
            }`}
          >
            🔍 Live SQLite Table Browser
          </button>
          <button
            onClick={() => setActiveTab('provenance')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
              activeTab === 'provenance' 
                ? 'bg-[#10B981] text-[#080D18]' 
                : 'bg-[#131F30] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
            }`}
          >
            📋 Provenance Catalog ({provenance.length || 13} Datasets)
          </button>
        </div>
      </div>

      {activeTab === 'browser' ? (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-xs">
              <span className="text-[#94A3B8] font-mono">Select Table:</span>
              <select
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] font-mono text-xs focus:outline-none focus:border-[#10B981]"
              >
                {tables.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <span className="text-[#64748B] font-mono text-[11px]">({tableData.total_records} records in DB)</span>
            </div>

            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#101827] hover:bg-[#19263A] text-[#10B981] text-xs font-mono font-semibold border border-white/[0.08] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Table Data Preview */}
          <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg overflow-hidden">
            {loading ? (
              <div className="py-12 text-center text-xs text-[#94A3B8] font-mono flex items-center justify-center space-x-2">
                <RefreshCw className="w-4 h-4 text-[#10B981] animate-spin" />
                <span>Reading records from SQLite...</span>
              </div>
            ) : tableData.data && tableData.data.length > 0 ? (
              <div className="overflow-x-auto max-h-[500px]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="sticky top-0 bg-[#080D18] border-b border-white/[0.08]">
                    <tr className="text-[#94A3B8] font-mono text-[11px]">
                      {Object.keys(tableData.data[0]).map((col) => (
                        <th key={col} className="py-2.5 px-3 whitespace-nowrap">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] font-mono text-[#94A3B8]">
                    {tableData.data.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#101827]/60 transition-colors">
                        {Object.values(row).map((val, cIdx) => (
                          <td key={cIdx} className="py-2 px-3 whitespace-nowrap text-[#F1F5F9]">{String(val ?? '')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-[#64748B]">No records found.</div>
            )}
          </div>
        </div>
      ) : (
        /* Provenance Catalog Tab */
        <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-4">
          <div className="border-b border-white/[0.06] pb-3">
            <h3 className="text-sm font-bold text-[#F1F5F9]">Dataset Provenance Ledger (dataset_sources.csv)</h3>
            <p className="text-xs text-[#94A3B8]">Complete transparency audit distinguishing real public benchmarks, curated engineering reference tables, and synthetic records.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-[#94A3B8] font-mono text-[11px]">
                  <th className="py-2.5 px-3">Dataset Name</th>
                  <th className="py-2.5 px-3">Classification</th>
                  <th className="py-2.5 px-3">Source Organization</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Data Limitations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] text-[#94A3B8]">
                {provenance.map((p, idx) => (
                  <tr key={idx} className="hover:bg-[#101827]/60 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-[#10B981]">{p.dataset_name}</td>
                    <td className="py-2.5 px-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        p.classification?.includes('Real') 
                          ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25' 
                          : (p.classification?.includes('Curated') ? 'bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/25' : 'bg-white/[0.05] text-[#94A3B8] border border-white/[0.08]')
                      }`}>
                        {p.classification}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#F1F5F9]">{p.source_organization}</td>
                    <td className="py-2.5 px-3 text-[#94A3B8] leading-snug">{p.description}</td>
                    <td className="py-2.5 px-3 text-[#64748B] text-[11px] font-mono">{p.data_limitations}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}