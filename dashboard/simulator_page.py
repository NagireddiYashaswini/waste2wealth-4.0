"""
WASTE2WEALTH 4.0 - What-If Wealth Simulator Page
Signature simulation interface for sensitivity analysis, macro scenario modeling,
factory outages, circular subsidies, and comparative macroeconomic recalculations.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.graph_objects as go
from modules.wealth_simulator import run_what_if_simulation, get_baseline_ecosystem_metrics

def render_simulator_page(db_path: str):
    st.markdown("## ⚡ What-If Wealth Simulator")
    st.markdown(
        "*Signature Feature: Dynamic industrial scenario modeling engine. Test production shocks, "
        "freight tariffs, plant shutdowns, demand surges, and policy subsidies with instant circular recalculation.*"
    )
    
    # 1. Preset Scenarios Quick Loader
    st.markdown("### 🎯 Scenario Presets")
    col_p1, col_p2, col_p3, col_p4, col_p5 = st.columns(5)
    
    preset_choice = None
    if col_p1.button("🏭 Production +30%"):
        preset_choice = "prod30"
    if col_p2.button("🚚 Freight Inflation +20%"):
        preset_choice = "trans20"
    if col_p3.button("♻️ Recycled Demand 2x"):
        preset_choice = "demand2x"
    if col_p4.button("⚠️ Anchor Plant Outage"):
        preset_choice = "outage"
    if col_p5.button("💵 Circular Subsidy $25/t"):
        preset_choice = "subsidy"
        
    # Default Parameter values based on selection
    prod_val = 1.30 if preset_choice == "prod30" else 1.0
    trans_val = 1.20 if preset_choice == "trans20" else 1.0
    demand_val = 2.0 if preset_choice == "demand2x" else 1.0
    subsidy_val = 25.0 if preset_choice == "subsidy" else 0.0
    excluded_fact = "FACT-001" if preset_choice == "outage" else "None"
    
    st.markdown("---")
    
    # 2. Simulation Sliders
    st.markdown("### 🎛️ Scenario Parameter Controls")
    
    s_col1, s_col2, s_col3 = st.columns(3)
    with s_col1:
        prod_mult = st.slider("Production Scale Multiplier:", min_value=0.5, max_value=2.0, value=float(prod_val), step=0.05, help="Simulates factory ramp-up or slowdown.")
        waste_mult = st.slider("Waste Generation Rate Factor:", min_value=0.6, max_value=1.6, value=1.0, step=0.05, help="Simulates process efficiency or scrap rate changes.")
        demand_mult = st.slider("Secondary Material Demand Factor:", min_value=0.5, max_value=2.5, value=float(demand_val), step=0.1, help="Simulates market appetite for circular inputs.")
        
    with s_col2:
        trans_mult = st.slider("Transportation Freight Tariff Factor:", min_value=0.7, max_value=2.0, value=float(trans_val), step=0.05, help="Simulates fuel price shocks or logistics constraints.")
        proc_mult = st.slider("Processing OPEX Multiplier:", min_value=0.7, max_value=1.8, value=1.0, step=0.05, help="Simulates secondary processing energy and labor inflation.")
        subsidy = st.number_input("Circular Policy Subsidy ($/Ton):", min_value=0.0, max_value=100.0, value=float(subsidy_val), step=5.0)
        
    with s_col3:
        conn = sqlite3.connect(db_path)
        fact_list = ["None"] + [r[0] for r in conn.execute("SELECT factory_id FROM factories ORDER BY factory_id LIMIT 40").fetchall()]
        conn.close()
        outage_idx = fact_list.index(excluded_fact) if excluded_fact in fact_list else 0
        selected_outage = st.selectbox("Simulate Factory Shutdown / Outage:", fact_list, index=outage_idx)
        new_volume = st.number_input("Establish New Symbiosis Link (Tons):", min_value=0.0, max_value=10000.0, value=0.0, step=100.0)
        carbon_tax = st.slider("Simulate Carbon Tax ($/tCO₂e):", min_value=0.0, max_value=80.0, value=0.0, step=5.0)
        
    st.markdown("<br>", unsafe_allow_html=True)
    
    # 3. Execute Simulation
    with st.spinner("Executing dynamic circular ecosystem recalculation..."):
        sim = run_what_if_simulation(
            production_multiplier=prod_mult,
            waste_rate_multiplier=waste_mult,
            transport_cost_multiplier=trans_mult,
            processing_cost_multiplier=proc_mult,
            recycled_demand_multiplier=demand_mult,
            circular_subsidy_usd_ton=subsidy,
            excluded_factory_id=selected_outage,
            new_symbiosis_volume_tons=new_volume,
            carbon_tax_usd_ton=carbon_tax
        )
        
    base = sim["baseline"]
    res = sim["simulated"]
    deltas = sim["deltas"]
    pcts = sim["pct_changes"]
    
    # 4. Comparative KPI Cards
    st.markdown("### 📊 Baseline vs Simulated Outcome Comparison")
    
    k1, k2, k3, k4 = st.columns(4)
    with k1:
        st.metric(
            label="📦 Total Waste Generated",
            value=f"{res['total_waste_generated_tons']:,.0f} Tons",
            delta=f"{deltas['total_waste_generated_tons']:+,.0f} t ({pcts['total_waste_generated_tons']:+.1f}%)"
        )
    with k2:
        st.metric(
            label="♻️ Waste Diverted / Valorized",
            value=f"{res['total_waste_recovered_tons']:,.0f} Tons",
            delta=f"{deltas['total_waste_recovered_tons']:+,.0f} t ({pcts['total_waste_recovered_tons']:+.1f}%)"
        )
    with k3:
        st.metric(
            label="🔄 Landfill Diversion Rate",
            value=f"{res['landfill_diversion_rate_pct']:.1f}%",
            delta=f"{res['landfill_diversion_rate_pct'] - base['landfill_diversion_rate_pct']:+.1f}% pts"
        )
    with k4:
        st.metric(
            label="💰 Net Economic Wealth",
            value=f"${res['net_economic_wealth_usd']:,.0f}",
            delta=f"${deltas['net_economic_wealth_usd']:+,.0f} ({pcts['net_economic_wealth_usd']:+.1f}%)"
        )
        
    st.markdown("<br>", unsafe_allow_html=True)
    
    # 5. Narrative Explanation Box
    st.markdown(
        f"""
        <div style="background-color: #161B22; border-left: 6px solid #3B82F6; padding: 18px; border-radius: 6px;">
            <h4 style="margin: 0; color: #58A6FF;">📝 Automated Circular Impact Analysis</h4>
            <p style="margin-top: 8px; margin-bottom: 0; color: #E6EDF3; font-size: 1.05rem;">
                {sim['narrative_summary']}
            </p>
        </div>
        """,
        unsafe_allow_html=True
    )
    
    st.markdown("<br>", unsafe_allow_html=True)
    
    # 6. Side-by-Side Visual Comparison (Grouped Bar Chart)
    st.markdown("### 📊 Macroeconomic Balance Comparison")
    
    categories = [
        "Gross Material Revenue",
        "Processing Expenditure",
        "Logistics Freight",
        "Avoided Landfill Outlay",
        "Net Wealth Created"
    ]
    base_values = [
        base["gross_material_revenue_usd"],
        base["total_processing_cost_usd"],
        base["total_transport_cost_usd"],
        base["avoided_disposal_fees_usd"],
        base["net_economic_wealth_usd"]
    ]
    sim_values = [
        res["gross_material_revenue_usd"],
        res["total_processing_cost_usd"],
        res["total_transport_cost_usd"],
        res["avoided_disposal_fees_usd"],
        res["net_economic_wealth_usd"]
    ]
    
    fig_comp = go.Figure(data=[
        go.Bar(name='Baseline Scenario', x=categories, y=base_values, marker_color='#6B7280'),
        go.Bar(name='Simulated Scenario', x=categories, y=sim_values, marker_color='#10B981')
    ])
    fig_comp.update_layout(
        barmode='group',
        template="plotly_dark",
        height=400,
        margin=dict(l=10, r=10, t=30, b=10),
        yaxis_title="USD ($)"
    )
    st.plotly_chart(fig_comp, use_container_width=True)
