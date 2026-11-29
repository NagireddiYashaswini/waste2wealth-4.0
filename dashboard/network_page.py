"""
WASTE2WEALTH 4.0 - Resource Exchange Network Page
Graph-based network analysis and interactive visualization of industrial symbiosis clusters using NetworkX and Plotly.
"""

import streamlit as st
import pandas as pd
import numpy as np
import networkx as nx
import plotly.graph_objects as go
from modules.opportunity_discovery import build_industrial_network

def render_network_page(db_path: str):
    st.markdown("## 🌐 Industrial Resource Exchange Network")
    st.markdown(
        "*Graph Network Analytics: Visualizes eco-industrial park connectivity, material cascades, "
        "and anchor symbiosis hubs linking waste generators and manufacturing consumers.*"
    )
    
    col_ctrl1, col_ctrl2 = st.columns([1, 3])
    with col_ctrl1:
        include_verified = st.checkbox("Include Documented Historical Exchanges", value=True)
        max_edges = st.slider("Display Edge Limit (for clarity):", min_value=20, max_value=300, value=80, step=20)
        
    G, metrics = build_industrial_network(include_historical=include_verified)
    
    # 1. Network Analytics KPIs
    m1, m2, m3, m4 = st.columns(4)
    with m1:
        st.metric("🏢 Total Network Nodes", f"{metrics['total_factories_nodes']} Factories")
    with m2:
        st.metric("🔗 Symbiosis Edges", f"{min(metrics['total_exchange_edges'], max_edges)} Active Links")
    with m3:
        st.metric("🕸️ Network Density", f"{metrics['network_density']:.4f}")
    with m4:
        st.metric("🧩 Connected Clusters", f"{metrics['connected_components_count']} Components")
        
    st.markdown("---")
    
    # 2. Interactive Graph Visualization using NetworkX Layout & Plotly
    # Use spring layout for clear topological grouping
    pos = nx.spring_layout(G, seed=42, k=0.35, iterations=40)
    
    edge_x = []
    edge_y = []
    edge_hover = []
    
    count = 0
    for edge in G.edges(data=True):
        if count >= max_edges:
            break
        u, v, data = edge
        if u in pos and v in pos:
            x0, y0 = pos[u]
            x1, y1 = pos[v]
            edge_x.extend([x0, x1, None])
            edge_y.extend([y0, y1, None])
            count += 1
            
    edge_trace = go.Scatter(
        x=edge_x, y=edge_y,
        line=dict(width=1.2, color='#4B5563'),
        hoverinfo='none',
        mode='lines'
    )
    
    node_x = []
    node_y = []
    node_text = []
    node_color = []
    
    sector_color_map = {
        "Steel Manufacturing": "#EF4444",
        "Automobile Manufacturing": "#F59E0B",
        "Food Processing": "#10B981",
        "Textile Manufacturing": "#EC4899",
        "Plastic Manufacturing": "#3B82F6",
        "Paper Manufacturing": "#8B5CF6",
        "Electronics Manufacturing": "#06B6D4",
        "Chemical Manufacturing": "#14B8A6",
        "Cement Manufacturing": "#A855F7"
    }
    
    for node in G.nodes():
        if node in pos:
            x, y = pos[node]
            node_x.append(x)
            node_y.append(y)
            n_data = G.nodes[node]
            sector = n_data.get("sector", "Industrial")
            node_color.append(sector_color_map.get(sector, "#9CA3AF"))
            deg = G.degree(node)
            node_text.append(f"<b>{n_data.get('name', node)}</b><br>Sector: {sector}<br>Cluster: {n_data.get('cluster', 'N/A')}<br>Exchanges: {deg}")
            
    node_trace = go.Scatter(
        x=node_x, y=node_y,
        mode='markers',
        hoverinfo='text',
        text=node_text,
        marker=dict(
            showscale=False,
            color=node_color,
            size=14,
            line=dict(width=2, color='#1F2937')
        )
    )
    
    fig_net = go.Figure(
        data=[edge_trace, node_trace],
        layout=go.Layout(
            title="<b>Topology of Cross-Industry Circular Exchanges</b>",
            showlegend=False,
            hovermode='closest',
            margin=dict(b=20, l=10, r=10, t=40),
            xaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
            yaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
            template="plotly_dark",
            height=540
        )
    )
    st.plotly_chart(fig_net, use_container_width=True)
    
    # 3. Top Anchor Hubs
    st.markdown("### ⚓ Top Eco-Industrial Anchor Hubs (Degree Centrality)")
    df_hubs = pd.DataFrame(metrics["top_anchor_hubs"])
    if not df_hubs.empty:
        st.dataframe(
            df_hubs.rename(columns={
                "factory_id": "Factory ID",
                "name": "Factory Name",
                "centrality": "Degree Centrality Score"
            }),
            use_container_width=True
        )
