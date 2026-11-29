"""
WASTE2WEALTH 4.0 - Industrial Market Intelligence Page
Economic valuation calculator, historical scrap pricing trends, and circular ROI estimation.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.express as px
from modules.market_intelligence import (
    get_scrap_price_history,
    calculate_material_economic_valuation
)
from modules.data_cleaning import MATERIAL_TAXONOMY

def render_market_page(db_path: str):
    st.markdown("## 📈 Industrial Market Intelligence & Economic Valuation")
    st.markdown(
        "*Economic Intelligence Engine: Analyzes historical secondary commodity markets, "
        "predicts material recovery market value using Random Forest regression, and evaluates circular venture ROI.*"
    )
    
    tab1, tab2 = st.tabs(["💰 Real-Time Valuation & ROI Calculator", "📊 Historical Scrap Price Indices"])
    
    with tab1:
        st.markdown("### Material Economic Valuation Calculator")
        st.caption("ℹ️ Estimates derived from Random Forest ML model trained on multi-attribute commodity indices.")
        
        c1, c2 = st.columns(2)
        with c1:
            mat_keys = list(MATERIAL_TAXONOMY.keys())
            mat_labels = [MATERIAL_TAXONOMY[k]["canonical_name"] for k in mat_keys]
            sel_idx = st.selectbox("Select Material Stream:", range(len(mat_keys)), format_func=lambda i: mat_labels[i])
            selected_mat = mat_labels[sel_idx]
            
            tonnage = st.number_input("Recoverable Volume (Metric Tons):", min_value=1.0, max_value=25000.0, value=120.0, step=10.0)
            purity = st.slider("Material Purity (%):", min_value=40.0, max_value=99.9, value=92.0, step=0.5)
            
        with c2:
            distance = st.slider("Logistics Transit Distance (km):", min_value=5.0, max_value=600.0, value=65.0, step=5.0)
            demand_idx = st.slider("Market Demand Index (1.0 = Baseline):", min_value=0.6, max_value=1.6, value=1.05, step=0.05)
            tipping_fee = st.number_input("Avoided Landfill Tipping Fee ($/ton):", min_value=10.0, max_value=120.0, value=38.0, step=2.0)
            
        st.markdown("<br>", unsafe_allow_html=True)
        
        # Calculate valuation
        val = calculate_material_economic_valuation(
            material_name=selected_mat,
            quantity_tons=tonnage,
            purity_pct=purity,
            distance_km=distance,
            demand_index=demand_idx,
            disposal_tipping_fee_ton=tipping_fee
        )
        
        # Output Metrics
        st.markdown(f"### Economic Summary: {selected_mat} ({tonnage:,.0f} Tons)")
        
        k1, k2, k3, k4 = st.columns(4)
        with k1:
            st.metric("💵 Predicted Scrap Value", f"${val['predicted_unit_recovery_usd_ton']:,.2f} / Ton")
        with k2:
            st.metric("📦 Gross Recovery Revenue", f"${val['gross_recovery_value_usd']:,.2f}")
        with k3:
            st.metric("💎 Net Economic Benefit", f"${val['net_economic_benefit_usd']:,.2f}")
        with k4:
            st.metric("📈 Circular Venture ROI", f"{val['return_on_investment_pct']}%")
            
        st.markdown(
            f"""
            <div style="background-color: #161B22; border: 1px solid #30363D; padding: 15px; border-radius: 6px; margin-top: 15px;">
                <b style="color: #58A6FF;">Viability Assessment:</b> <span style="color: #3FB950;">{val['economic_viability_verdict']}</span><br>
                <span style="color: #8B949E; font-size: 0.9rem;">
                    • Avoided Landfill Outlay: <b>${val['avoided_landfill_tipping_fee_usd']:,.2f}</b> | 
                    • Processing OPEX: <b>${val['processing_cost_usd']:,.2f}</b> | 
                    • Freight Transport: <b>${val['transport_cost_usd']:,.2f}</b> | 
                    • Estimated CO₂ Abatement: <b>{val['co2_abatement_tons']:,.1f} tCO₂e</b>
                </span>
            </div>
            """,
            unsafe_allow_html=True
        )
        
    with tab2:
        st.markdown("### Historical Scrap Market Pricing Trends")
        conn = sqlite3.connect(db_path)
        cats = ["All"] + [r[0] for r in conn.execute("SELECT DISTINCT material_category FROM scrap_prices").fetchall()]
        clusters = ["All"] + [r[0] for r in conn.execute("SELECT DISTINCT trading_cluster FROM scrap_prices").fetchall()]
        conn.close()
        
        col_f1, col_f2 = st.columns(2)
        with col_f1:
            sel_cat = st.selectbox("Filter Category:", cats)
        with col_f2:
            sel_clust = st.selectbox("Filter Cluster:", clusters)
            
        df_history = get_scrap_price_history(category=sel_cat, cluster=sel_clust)
        
        if not df_history.empty:
            fig_trend = px.line(
                df_history,
                x="date",
                y="scrap_quote_usd_ton",
                color="material_name",
                labels={"scrap_quote_usd_ton": "Scrap Price ($/Ton)", "date": "Quotation Date"},
                title="Historical Scrap Market Price Trajectory"
            )
            fig_trend.update_layout(template="plotly_dark", height=420, margin=dict(l=10, r=10, t=40, b=10))
            st.plotly_chart(fig_trend, use_container_width=True)
            
            st.dataframe(df_history.tail(20), use_container_width=True)
