"""
WASTE2WEALTH 4.0 - Industrial Digital Twin Page
Simulated cyber-physical factory telemetry: active power, thermal dynamics,
machine operating states, real-time waste generation, and sensor health monitoring.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from modules.digital_twin import (
    get_digital_twin_factories,
    get_factory_telemetry_history,
    simulate_digital_twin_tick
)

def render_digital_twin_page(db_path: str):
    st.markdown("## 🏭 Industrial Digital Twin Factory")
    st.markdown(
        "*Cyber-Physical Factory Mirror: Live telemetry monitoring of machine operating states, "
        "energy load, core temperatures, and real-time waste generation dynamics across virtual facilities.*"
    )
    
    df_factories = get_digital_twin_factories()
    
    col_sel1, col_sel2 = st.columns([2, 1])
    with col_sel1:
        factory_names = df_factories["factory_id"] + " - " + df_factories["factory_name"] + " (" + df_factories["industry_sector"] + ")"
        selected_factory_idx = st.selectbox("Select Factory Digital Twin:", range(len(factory_names)), format_func=lambda i: factory_names.iloc[i])
        selected_factory = df_factories.iloc[selected_factory_idx]
        
    with col_sel2:
        st.markdown(
            f"""
            <div style="background-color: #161B22; border: 1px solid #30363D; padding: 12px; border-radius: 6px; font-size: 0.9rem;">
                <b>Sector:</b> {selected_factory['industry_sector']}<br>
                <b>Cluster:</b> {selected_factory['cluster_location']}<br>
                <b>ISO 14001:</b> {'✅ Certified' if selected_factory['iso14001_certified'] else '❌ Not Certified'}<br>
                <b>Annual Capacity:</b> {selected_factory['annual_production_capacity_tons']:,.0f} Tons
            </div>
            """,
            unsafe_allow_html=True
        )
        
    st.markdown("---")
    
    # Dynamic Simulation Controls
    st.markdown("### 🎛️ Digital Twin Dynamic Parameter Tuning")
    p1, p2 = st.columns(2)
    with p1:
        load_adj = st.slider("Dynamic Production Load Adjustment (%):", min_value=-50, max_value=50, value=0, step=5)
    with p2:
        status_override = st.selectbox("Machine Operating Status Override:", ["Auto", "Running", "Idle", "Maintenance"])
        
    # Execute Tick Simulation
    live_state = simulate_digital_twin_tick(
        factory_id=selected_factory["factory_id"],
        load_adjustment_pct=load_adj,
        status_override=status_override
    )
    
    # Display Live Cyber-Physical Sensor Readings
    st.markdown("### 📡 Live Cyber-Physical Sensor Readings")
    k1, k2, k3, k4, k5 = st.columns(5)
    with k1:
        st.metric("⚡ Active Power", f"{live_state['active_power_kw']:,.1f} kW", delta=f"{load_adj}% Load")
    with k2:
        st.metric("⚙️ Power Factor", f"{live_state['power_factor']:.2f}")
    with k3:
        st.metric("🌡️ Core Temperature", f"{live_state['machine_core_temperature_c']:.1f} °C", delta=live_state['thermal_status'])
    with k4:
        st.metric("🗑️ Waste Output Rate", f"{live_state['real_time_waste_gen_tons_hr']:.3f} t/hr", delta=selected_factory["primary_waste_stream"])
    with k5:
        st.metric("☁️ Carbon Emission", f"{live_state['carbon_emissions_kg_co2_hr']:,.1f} kg/hr")
        
    st.markdown("<br>", unsafe_allow_html=True)
    
    # Historical Sensor Telemetry Stream Chart
    st.markdown("### 📈 IoT Sensor Telemetry Stream (Chronological)")
    df_hist = get_factory_telemetry_history(selected_factory["factory_id"], limit=60)
    
    if not df_hist.empty:
        fig_telemetry = go.Figure()
        fig_telemetry.add_trace(go.Scatter(
            x=df_hist["timestamp"],
            y=df_hist["active_power_kw"],
            name="Active Power (kW)",
            line=dict(color="#3B82F6", width=2)
        ))
        fig_telemetry.add_trace(go.Scatter(
            x=df_hist["timestamp"],
            y=df_hist["machine_core_temperature_c"] * 20.0, # scaled for secondary visual comparison
            name="Core Temp Scaled (°C x 20)",
            line=dict(color="#EF4444", width=2, dash="dot")
        ))
        fig_telemetry.update_layout(
            template="plotly_dark",
            height=380,
            margin=dict(l=10, r=10, t=30, b=10),
            hovermode="x unified"
        )
        st.plotly_chart(fig_telemetry, use_container_width=True)
        
        st.dataframe(df_hist.tail(15), use_container_width=True)
