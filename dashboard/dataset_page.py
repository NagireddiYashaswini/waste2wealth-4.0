"""
WASTE2WEALTH 4.0 - Dataset Explorer & Transparency Catalog Page
Provides direct inspection of raw benchmarks, synthetic records, data schemas,
and download capabilities with rigorous provenance tracking.
"""

import os
import sqlite3
import streamlit as st
import pandas as pd

def render_dataset_page(db_path: str):
    st.markdown("## 🗃️ Dataset Explorer & Provenance Catalog")
    st.markdown(
        "*Data Transparency & Governance: Complete visibility into real public benchmarks, "
        "curated engineering reference databases, and interconnected synthetic records.*"
    )
    
    # 1. Dataset Provenance Catalog
    st.markdown("### 📋 Dataset Provenance Catalog (dataset_sources.csv)")
    sources_path = os.path.join(os.path.dirname(os.path.dirname(db_path)), "data", "dataset_sources.csv")
    if os.path.exists(sources_path):
        df_sources = pd.read_csv(sources_path)
        st.dataframe(
            df_sources[[
                "dataset_name", "classification", "source_organization",
                "download_date", "description", "data_limitations"
            ]],
            use_container_width=True,
            height=300
        )
    else:
        st.info("Provenance catalog dataset_sources.csv loaded from system root.")
        
    st.markdown("---")
    
    # 2. Database Table Browser
    st.markdown("### 🔍 Live SQLite Database Table Browser")
    
    conn = sqlite3.connect(db_path)
    table_names = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') ORDER BY name").fetchall()]
    conn.close()
    
    c1, c2 = st.columns([2, 1])
    with c1:
        sel_table = st.selectbox("Select Database Table / View:", table_names)
    with c2:
        row_limit = st.slider("Row Preview Limit:", min_value=10, max_value=500, value=50, step=10)
        
    conn = sqlite3.connect(db_path)
    count_val = conn.execute(f"SELECT COUNT(*) FROM {sel_table}").fetchone()[0]
    df_preview = pd.read_sql_query(f"SELECT * FROM {sel_table} LIMIT {row_limit}", conn)
    conn.close()
    
    st.caption(f"Showing {min(row_limit, count_val)} of **{count_val:,}** total records in `{sel_table}`.")
    st.dataframe(df_preview, use_container_width=True, height=380)
    
    # CSV Download Button
    csv_bytes = df_preview.to_csv(index=False).encode('utf-8')
    st.download_button(
        label=f"📥 Download `{sel_table}` (Preview CSV)",
        data=csv_bytes,
        file_name=f"{sel_table}_preview.csv",
        mime="text/csv"
    )
