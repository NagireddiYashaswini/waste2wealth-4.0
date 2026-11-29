"""
WASTE2WEALTH 4.0 - Industrial Waste DNA Page
Profiles material physical and chemical attributes, calculates sector compatibility scores,
and visualizes valorization pathways.
"""

import sqlite3
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from modules.waste_dna import (
    calculate_dna_compatibility_score,
    get_material_catalog,
    get_transformation_pathways_for_material
)
from modules.data_cleaning import MATERIAL_TAXONOMY, standardize_material_name

def render_waste_dna_page(db_path: str):
    st.markdown("## 🧬 Industrial Waste DNA Engine")
    st.markdown(
        "*Digital Material Fingerprinting: Analyzes physical, thermodynamic, and contamination attributes "
        "to evaluate cross-sector utilization feasibility and assign circular compatibility grades.*"
    )
    
    tab1, tab2 = st.tabs(["🧪 Interactive DNA Profiler & Scoring", "📚 Standard Material Database & Pathways"])
    
    with tab1:
        st.markdown("### Material Specification Input")
        col_input1, col_input2 = st.columns(2)
        
        with col_input1:
            mat_options = list(MATERIAL_TAXONOMY.keys())
            mat_labels = [f"{v['canonical_name']} ({v['category']})" for v in MATERIAL_TAXONOMY.values()]
            selected_idx = st.selectbox(
                "Select Pre-configured Material or Enter Custom:",
                range(len(mat_options)),
                format_func=lambda i: mat_labels[i]
            )
            selected_key = mat_options[selected_idx]
            default_mat = MATERIAL_TAXONOMY[selected_key]
            
            custom_name = st.text_input("Material Identifier / Batch Name:", value=default_mat["canonical_name"])
            target_industry = st.selectbox(
                "Target Consumer Industry Sector:",
                [
                    "Cement Manufacturing",
                    "Steel Manufacturing",
                    "Automobile Manufacturing",
                    "Plastic Manufacturing",
                    "Textile Manufacturing",
                    "Paper Manufacturing",
                    "Chemical Manufacturing",
                    "Food Processing",
                    "Electronics Manufacturing"
                ]
            )
            quantity_tons = st.number_input("Batch Quantity (Metric Tons):", min_value=1.0, max_value=50000.0, value=75.0, step=5.0)
            is_hazardous = st.radio("Hazardous Classification:", ["No", "Yes"], horizontal=True)

        with col_input2:
            purity = st.slider("Nominal Purity (%):", min_value=40.0, max_value=99.9, value=float(default_mat["default_purity"]), step=0.5)
            moisture = st.slider("Moisture Content (%):", min_value=0.0, max_value=50.0, value=2.5, step=0.5)
            contamination = st.slider("Foreign Contaminant Burden (%):", min_value=0.0, max_value=40.0, value=round(100.0 - purity, 1), step=0.5)
            disposal_method = st.selectbox(
                "Current Baseline Disposal Route:",
                ["Direct Landfill", "Uncontrolled Incineration", "Open Storage Yard", "Municipal Hauling"]
            )
            
        st.markdown("<br>", unsafe_allow_html=True)
        
        # Calculate DNA Compatibility Score
        result = calculate_dna_compatibility_score(
            material_name=custom_name,
            target_industry=target_industry,
            purity_pct=purity,
            moisture_pct=moisture,
            contamination_pct=contamination,
            is_hazardous=is_hazardous
        )
        
        # Display Results
        res_col1, res_col2 = st.columns([1, 1.2])
        with res_col1:
            st.markdown("### Compatibility Verdict")
            score = result["composite_compatibility_score"]
            score_color = "#10B981" if score >= 80 else ("#F59E0B" if score >= 60 else "#EF4444")
            
            st.markdown(
                f"""
                <div style="background-color: #161B22; border-left: 6px solid {score_color}; padding: 20px; border-radius: 8px;">
                    <h1 style="color: {score_color}; margin: 0; font-size: 3.2rem;">{score} <span style="font-size: 1.5rem;">/ 100</span></h1>
                    <h3 style="margin-top: 10px; color: #E6EDF3;">{result['grade']}</h3>
                    <p style="color: #8B949E; font-size: 0.95rem;"><b>Recommendation:</b> {result['recommendation']}</p>
                    <p style="color: #8B949E; margin-bottom: 0;"><b>Standard Taxonomy:</b> {result['standard_material_id']} | <b>Class:</b> {result['category']}</p>
                </div>
                """,
                unsafe_allow_html=True
            )
            
        with res_col2:
            st.markdown("### DNA Component Breakdown")
            breakdown = result["component_breakdown"]
            categories = list(breakdown.keys())
            values = list(breakdown.values())
            
            # Radar chart
            radar_fig = go.Figure(data=go.Scatterpolar(
                r=values + [values[0]],
                theta=[c.replace('_', ' ').title() for c in categories] + [categories[0].replace('_', ' ').title()],
                fill='toself',
                fillcolor='rgba(16, 185, 129, 0.3)',
                line=dict(color='#10B981', width=2)
            ))
            radar_fig.update_layout(
                polar=dict(
                    radialaxis=dict(visible=True, range=[0, 100], color="#8B949E")
                ),
                template="plotly_dark",
                height=320,
                margin=dict(l=40, r=40, t=20, b=20)
            )
            st.plotly_chart(radar_fig, use_container_width=True)
            
    with tab2:
        st.markdown("### Curated Technical Material Catalog")
        df_mat = get_material_catalog()
        st.dataframe(
            df_mat[[
                "material_name", "category", "standard_code", "density_g_cm3",
                "melting_temperature_c", "calorific_value_mj_kg", "nominal_purity_pct",
                "virgin_market_ref_usd_ton", "embodied_carbon_kg_co2_kg"
            ]],
            use_container_width=True,
            height=300
        )
        
        st.markdown("### Pre-Engineered Valorization Pathways")
        sel_mat_filter = st.selectbox("Filter Pathways by Material:", ["All"] + list(df_mat["base_material"].unique()))
        
        conn = sqlite3.connect(db_path)
        if sel_mat_filter == "All":
            df_path = pd.read_sql_query("SELECT * FROM transformation_pathways LIMIT 50", conn)
        else:
            df_path = pd.read_sql_query("SELECT * FROM transformation_pathways WHERE source_material = ?", conn, params=[sel_mat_filter])
        conn.close()
        
        st.dataframe(
            df_path[[
                "transformation_id", "source_material", "target_industry", "transformation_technique",
                "input_quality_tier", "process_yield_pct", "processing_cost_usd_ton",
                "energy_required_kwh_ton", "co2_abatement_factor_ton_per_ton"
            ]],
            use_container_width=True,
            height=280
        )
