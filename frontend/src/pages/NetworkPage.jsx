import React, { useState, useEffect } from 'react';
import { Network, Activity, ShieldCheck, Factory, Layers, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function NetworkPage() {
  const [graphData, setGraphData] = useState(null);
  const [maxEdges, setMaxEdges] = useState(60);
  const [includeHistorical, setIncludeHistorical] = useState(true);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    loadGraph();
  }, [maxEdges, includeHistorical]);

  const loadGraph = async () => {
    setLoading(true);
    try {
      const data = await api.getNetworkGraph(includeHistorical, maxEdges);
      setGraphData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sectorColors = {
    'Steel Manufacturing': '#EF4444',
    'Automobile Manufacturing': '#F59E0B',
    'Food Processing': '#10B981',
    'Textile Manufacturing': '#EC4899',
    'Plastic Manufacturing': '#3B82F6',
    'Paper Manufacturing': '#8B5CF6',
    'Electronics Manufacturing': '#06B6D4',
    'Chemical Manufacturing': '#14B8A6',
    'Cement Manufacturing': '#A855F7'
  };

  // Generate deterministic 2D coordinates for nodes in SVG canvas (500x380)
  const nodes = (graphData?.nodes || []).slice(0, 36);
  const nodeCoords = {};
  nodes.forEach((n, idx) => {
    const angle = (idx / nodes.length) * 2 * Math.PI;
    const radius = 130 + (idx % 3) * 28;
    nodeCoords[n.id] = {
      x: 250 + radius * Math.cos(angle),
      y: 190 + radius * Math.sin(angle)
    };
  });

  const edges = (graphData?.edges || []).slice(0, maxEdges).filter(e => nodeCoords[e.source] && nodeCoords[e.target]);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/[0.08] gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Resource Exchange Network Graph</h1>
            <span className="px-2 py-0.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#3B82F6] text-[10px] font-mono font-bold">
              TOPOLOGICAL SURVEILLANCE
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Graph network surveillance: mapping eco-industrial park connectivity, material cascades, and anchor hubs across 150 facilities.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <label className="flex items-center space-x-2 text-[#94A3B8] cursor-pointer">
            <input
              type="checkbox"
              checked={includeHistorical}
              onChange={(e) => setIncludeHistorical(e.target.checked)}
              className="rounded bg-[#101827] border-white/[0.1] text-[#10B981] focus:ring-0"
            />
            <span className="font-mono text-[11px]">Include Historical Contracts</span>
          </label>
        </div>
      </div>

      {/* Network KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Total Factory Nodes</div>
          <div className="text-2xl font-black text-[#F1F5F9] mt-1">{graphData?.metrics?.total_factories_nodes || 150}</div>
          <div className="text-[10px] text-[#06B6D4] font-mono mt-0.5">Monitored Facilities</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Active Symbiosis Edges</div>
          <div className="text-2xl font-black text-[#10B981] mt-1">{graphData?.metrics?.total_exchange_edges || 600}</div>
          <div className="text-[10px] text-[#10B981] font-mono mt-0.5">Bilateral Material Loops</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Network Density</div>
          <div className="text-2xl font-black text-[#F59E0B] mt-1">{(graphData?.metrics?.network_density || 0.0268).toFixed(4)}</div>
          <div className="text-[10px] text-[#F59E0B] font-mono mt-0.5">Clustering Connectivity</div>
        </div>
        <div className="p-4 rounded-xl bg-[#131F30] border border-white/[0.08] shadow-lg text-center">
          <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Connected Clusters</div>
          <div className="text-2xl font-black text-[#3B82F6] mt-1">{graphData?.metrics?.connected_components_count || 1}</div>
          <div className="text-[10px] text-[#3B82F6] font-mono mt-0.5">Unified Regional Grid</div>
        </div>
      </div>

      {/* Interactive Network Graph Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg relative space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#F1F5F9]">Topology of Cross-Industry Circular Exchanges</h3>
              <p className="text-[11px] text-[#94A3B8]">Nodes represent manufacturing plants; directed edges represent resource transactions.</p>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-[#94A3B8] font-mono text-[11px]">Edges:</span>
              <input
                type="range"
                min="20"
                max="100"
                value={maxEdges}
                onChange={(e) => setMaxEdges(parseInt(e.target.value))}
                className="w-24 accent-[#10B981]"
              />
              <span className="font-mono text-[#10B981] font-bold text-[11px] w-6">{maxEdges}</span>
            </div>
          </div>

          {/* SVG Graph Canvas */}
          <div className="w-full h-[420px] bg-[#080D18] rounded-xl border border-white/[0.06] overflow-hidden relative flex items-center justify-center">
            <svg viewBox="0 0 500 380" className="w-full h-full">
              {/* Edges */}
              {edges.map((e, idx) => {
                const src = nodeCoords[e.source];
                const dst = nodeCoords[e.target];
                return (
                  <line
                    key={idx}
                    x1={src.x}
                    y1={src.y}
                    x2={dst.x}
                    y2={dst.y}
                    stroke="#1E293B"
                    strokeWidth="1.2"
                    strokeOpacity="0.8"
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((n, idx) => {
                const coord = nodeCoords[n.id];
                const color = sectorColors[n.sector] || '#10B981';
                const isSelected = selectedNode?.id === n.id;
                return (
                  <g 
                    key={idx} 
                    className="cursor-pointer group"
                    onClick={() => setSelectedNode(n)}
                  >
                    {isSelected && (
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r="14"
                        fill={color}
                        fillOpacity="0.25"
                        className="animate-ping"
                      />
                    )}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? 10 : 7}
                      fill={color}
                      stroke="#080D18"
                      strokeWidth={isSelected ? 3 : 1.5}
                      className="transition-all hover:scale-125"
                    />
                    <text
                      x={coord.x}
                      y={coord.y - 12}
                      fontSize="9"
                      fill="#F1F5F9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    >
                      {n.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sector Legend */}
          <div className="flex flex-wrap gap-2.5 pt-2 text-[10px] font-mono text-[#94A3B8]">
            {Object.entries(sectorColors).map(([sector, color], idx) => (
              <div key={idx} className="flex items-center space-x-1.5 bg-[#101827] px-2 py-1 rounded border border-white/[0.04]">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Node Inspection Card & Top Hubs */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider">Facility Node Inspector</h4>
            {selectedNode ? (
              <div className="space-y-2 text-xs font-mono bg-[#101827] p-3.5 rounded-xl border border-white/[0.06]">
                <div className="text-[#10B981] font-bold text-sm">{selectedNode.name}</div>
                <div className="text-[#94A3B8]">ID: <span className="text-[#F1F5F9]">{selectedNode.id}</span></div>
                <div className="text-[#94A3B8]">Sector: <span className="text-[#F1F5F9]">{selectedNode.sector}</span></div>
                <div className="text-[#94A3B8]">Cluster: <span className="text-[#F1F5F9]">{selectedNode.cluster}</span></div>
                <div className="text-[#94A3B8]">Active Links: <span className="text-[#06B6D4] font-bold">{selectedNode.degree} bilateral</span></div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#101827] border border-dashed border-white/[0.08] text-center text-xs text-[#64748B]">
                Click any node on the graph canvas to inspect facility operational metrics and degree centrality.
              </div>
            )}
          </div>

          {/* Top Anchor Hubs */}
          <div className="p-5 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-lg space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider">Top Anchor Hubs (Degree Centrality)</h4>
            <div className="space-y-2">
              {(graphData?.metrics?.top_anchor_hubs || []).slice(0, 5).map((hub, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-[#101827] border border-white/[0.04] text-xs">
                  <div>
                    <div className="font-semibold text-[#F1F5F9]">{hub.name}</div>
                    <div className="text-[10px] text-[#64748B] font-mono">{hub.factory_id}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25 font-bold">
                    Score: {hub.centrality}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}