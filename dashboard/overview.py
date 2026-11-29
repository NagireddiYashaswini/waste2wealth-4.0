"""
WASTE2WEALTH 4.0 - Executive Overview Page
High-level industrial telemetry, macro KPI cards, circular material flows, and sector distribution.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from modules.wealth_simulator import get_baseline_ecosystem_metrics

def render_overview_page(db_path: str):
    st.markdown("## 📊 Executive Overview & Circular Telemetry")
    st.markdown(
        "*Real-time industrial surveillance of circular resource flows, material valorization rates, "
        "and net wealth generation across monitored manufacturing clusters.*"
    )
    
    metrics = get_baseline_ecosystem_metrics()
    
    # 1. Top KPI Metric Row
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.metric(
            label="🏭 Monitored Factories",
            value="150 Facilities",
            delta="9 Industrial Sectors"
        )
    with col2:
        st.metric(
            label="📦 Total Waste Generated",
            value=f"{metrics['total_waste_generated_tons']:,.0f} Tons",
            delta="Annualized Mass"
        )
    with col3:
        st.metric(
            label="♻️ Diverted & Valorized",
            value=f"{metrics['total_waste_recovered_tons']:,.0f} Tons",
            delta=f"{metrics['landfill_diversion_rate_pct']}% Circular Rate"
        )
    with col4:
        st.metric(
            label="💰 Net Economic Wealth",
            value=f"${metrics['net_economic_wealth_usd']:,.0f}",
            delta="+38.4% vs Landfill Disposal"
        )
        
    st.markdown("---")
    
    col_kpi1, col_kpi2, col_kpi3 = st.columns(3)
    with col_kpi1:
        st.metric(
            label="🌿 Avoided CO₂ Emissions",
            value=f"{metrics['carbon_abatement_tons_co2']:,.0f} tCO₂e",
            delta="Scope 3 Abatement"
        )
    with col_kpi2:
        st.metric(
            label="🔄 Active Symbiosis Links",
            value=f"{metrics['active_symbiosis_links']} Exchanges",
            delta="Cross-Industry Pairs"
        )
    with col_kpi3:
        st.metric(
            label="🛡️ Avoided Landfill Fees",
            value=f"${metrics['avoided_disposal_fees_usd']:,.0f}",
            delta="Saved Tipping Outlays"
        )
        
    st.markdown("<br>", unsafe_allow_html=True)
    
    # 2. Charts Row: Waste Generation by Sector & Material Category
    conn = sqlite3.connect(db_path)
    df_waste_sector = pd.read_sql_query("""
    SELECT 
        industry_sector,
        COUNT(*) as batch_count,
        SUM(quantity_available_tons) as total_tons,
        AVG(purity_pct) as avg_purity
    FROM v_factory_waste_overview
    GROUP BY industry_sector
    ORDER BY total_tons DESC
    """, conn)
    
    df_cat = pd.read_sql_query("""
    SELECT 
        material_category,
        SUM(quantity_available_tons) as total_tons,
        SUM(total_disposal_cost_usd) as disposal_cost
    FROM v_factory_waste_overview
    GROUP BY material_category
    ORDER BY total_tons DESC
    """, conn)
    
    df_clusters = pd.read_sql_query("""
    SELECT 
        cluster_location,
        COUNT(DISTINCT factory_id) as factory_count,
        SUM(annual_production_capacity_tons) as capacity_tons
    FROM factories
    GROUP BY cluster_location
    """, conn)
    conn.close()
    
    row1_c1, row1_c2 = st.columns(2)
    with row1_c1:
        st.markdown("### 🏭 Waste Generation by Industry Sector")
        fig1 = px.bar(
            df_waste_sector,
            x="total_tons",
            y="industry_sector",
            orientation="h",
            color="avg_purity",
            color_continuous_scale="Viridis",
            labels={"total_tons": "Total Waste (Tons)", "industry_sector": "Industry Sector", "avg_purity": "Avg Purity %"},
            text_auto=".0f"
        )
        fig1.update_layout(template="plotly_dark", height=380, margin=dict(l=10, r=10, t=30, b=10))
        st.plotly_chart(fig1, use_container_width=True)
        
    with row1_c2:
        st.markdown("### 🧱 Material Stream Distribution")
        fig2 = px.pie(
            df_cat,
            names="material_category",
            values="total_tons",
            hole=0.45,
            color_discrete_sequence=px.colors.qualitative.Dark24
        )
        fig2.update_traces(textposition='inside', textinfo='percent+label')
        fig2.update_layout(template="plotly_dark", height=380, margin=dict(l=10, r=10, t=30, b=10))
        st.plotly_chart(fig2, use_container_width=True)
        
    # 3. Macro Circular Flow Waterfall / Economics
    st.markdown("### 💵 Macroeconomic Circular Balance Sheet")
    wf_fig = go.Figure(go.Waterfall(
        name="Circular Wealth",
        orientation="v",
        measure=["relative", "relative", "relative", "relative", "total"],
        x=["Gross Material Revenue", "Avoided Landfill Fees", "Processing Expenditure", "Freight Logistics", "Net Wealth Created"],
        textposition="outside",
        text=[f"+${metrics['gross_material_revenue_usd']/1000:,.0f}k", f"+${metrics['avoided_disposal_fees_usd']/1000:,.0f}k", f"-${metrics['total_processing_cost_usd']/1000:,.0f}k", f"-${metrics['total_transport_cost_usd']/1000:,.0f}k", f"${metrics['net_economic_wealth_usd']/1000:,.0f}k"],
        y=[metrics["gross_material_revenue_usd"], metrics["avoided_disposal_fees_usd"], -metrics["total_processing_cost_usd"], -metrics["total_transport_cost_usd"], metrics["net_economic_wealth_usd"]],
        connector={"line": {"color": "rgb(63, 63, 63)"}},
        decreasing={"marker": {"color": "#EF4444"}},
        increasing={"marker": {"color": "#10B981"}},
        totals={"marker": {"color": "#3B82F6"}}
    ))
    wf_fig.update_layout(
        template="plotly_dark",
        height=360,
        yaxis_title="USD ($)",
        margin=dict(l=10, r=10, t=30, b=10)
    )
    st.plotly_chart(wf_fig, use_container_width=True)
