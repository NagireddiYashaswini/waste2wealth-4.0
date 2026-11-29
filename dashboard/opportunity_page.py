"""
WASTE2WEALTH 4.0 - Cross-Industry Opportunity Discovery Page
AI-driven matching of waste generators with industrial consumers based on
multi-criteria constraints, geographic proximity, and net wealth potential.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.express as px
from modules.opportunity_discovery import discover_industrial_matches

def render_opportunity_page(db_path: str):
    st.markdown("## 🔍 Cross-Industry Opportunity Discovery Engine")
    st.markdown(
        "*Central Innovation: AI-driven matchmaker that bridges complementary industrial processes, "
        "transforming one factory's unvalorized waste stream into another factory's primary raw input.*"
    )
    
    # 1. Filter Controls
    with st.expander("🛠️ Multi-Criteria Matching Parameters & Constraint Filters", expanded=True):
        c1, c2, c3, c4 = st.columns(4)
        with c1:
            conn = sqlite3.connect(db_path)
            materials = ["All"] + [r[0] for r in conn.execute("SELECT DISTINCT standard_material_name FROM waste_records ORDER BY standard_material_name").fetchall()]
            conn.close()
            selected_material = st.selectbox("Material Stream:", materials)
        with c2:
            max_radius = st.slider("Max Logistics Radius (km):", min_value=25.0, max_value=800.0, value=350.0, step=25.0)
        with c3:
            min_score = st.slider("Min DNA Compatibility Score:", min_value=30.0, max_value=95.0, value=60.0, step=5.0)
        with c4:
            min_volume = st.number_input("Min Batch Tonnage:", min_value=1.0, max_value=500.0, value=10.0, step=5.0)
            
    # 2. Execute Matching Engine
    with st.spinner("Executing AI constraint-based matching and ranking..."):
        df_matches = discover_industrial_matches(
            selected_material=selected_material,
            max_radius_km=max_radius,
            min_compatibility_score=min_score,
            min_volume_tons=min_volume,
            limit=100
        )
        
    if df_matches.empty:
        st.warning("⚠️ No industrial pairings meet the specified radius and compatibility thresholds. Try broadening the search parameters.")
        return
        
    # Top KPI Metrics from Matches
    total_wealth_opp = df_matches["net_economic_benefit_usd"].sum()
    total_tons_opp = df_matches["quantity_tons"].sum()
    total_co2_opp = df_matches["co2_abated_tons"].sum()
    avg_score = df_matches["compatibility_score"].mean()
    
    k1, k2, k3, k4 = st.columns(4)
    with k1:
        st.metric("🎯 Viable Matches Found", f"{len(df_matches)} Opportunities")
    with k2:
        st.metric("📦 Recoverable Volume", f"{total_tons_opp:,.0f} Tons")
    with k3:
        st.metric("💰 Net Wealth Potential", f"${total_wealth_opp:,.0f}")
    with k4:
        st.metric("🌿 CO₂ Reduction Potential", f"{total_co2_opp:,.0f} tCO₂e")
        
    st.markdown("---")
    
    # 3. Interactive Scatter: Distance vs Net Economic Benefit
    st.markdown("### 🗺️ Opportunity Trade-off Landscape: Distance vs Net Wealth")
    fig_scatter = px.scatter(
        df_matches,
        x="distance_km",
        y="net_economic_benefit_usd",
        size="quantity_tons",
        color="compatibility_score",
        hover_name="material_name",
        hover_data=["supplier_name", "consumer_name", "match_ranking_score", "grade"],
        color_continuous_scale="Turbo",
        labels={
            "distance_km": "Logistics Distance (km)",
            "net_economic_benefit_usd": "Net Economic Benefit ($)",
            "compatibility_score": "DNA Score",
            "quantity_tons": "Batch Tons"
        }
    )
    fig_scatter.update_layout(template="plotly_dark", height=420, margin=dict(l=10, r=10, t=30, b=10))
    st.plotly_chart(fig_scatter, use_container_width=True)
    
    # 4. Filterable Ranked Opportunity Table
    st.markdown("### 📋 Ranked Industrial Symbiosis Recommendations")
    display_cols = [
        "match_id", "material_name", "supplier_name", "supplier_industry",
        "consumer_name", "consumer_industry", "quantity_tons", "distance_km",
        "compatibility_score", "net_economic_benefit_usd", "co2_abated_tons", "grade"
    ]
    st.dataframe(
        df_matches[display_cols].style.format({
            "quantity_tons": "{:,.1f}",
            "distance_km": "{:,.1f} km",
            "compatibility_score": "{:.1f}",
            "net_economic_benefit_usd": "${:,.2f}",
            "co2_abated_tons": "{:,.1f}"
        }),
        use_container_width=True,
        height=380
    )
