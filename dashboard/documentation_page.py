"""
WASTE2WEALTH 4.0 - Project Documentation & Viva Preparation Page
In-dashboard reader for academic project reports, technical architecture,
presentation outlines, and viva questions.
"""

import os
import streamlit as st

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(PROJECT_ROOT, "documentation")

def load_doc_file(filename: str) -> str:
    path = os.path.join(DOCS_DIR, filename)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    return f"*(Document `{filename}` is being generated...)*"

def render_documentation_page(db_path: str):
    st.markdown("## 📖 Comprehensive Project Documentation & Academic Reference")
    st.markdown(
        "*Complete academic dossier detailing problem formulation, Industry 4.0 principles, "
        "data engineering, mathematical models, viva exam preparation, and slide presentation guide.*"
    )
    
    tab1, tab2, tab3, tab4 = st.tabs([
        "📄 Complete Project Report",
        "🏗️ System Architecture",
        "🎓 Viva Questions & Answers (30+)",
        "📊 Presentation Outline"
    ])
    
    with tab1:
        st.markdown(load_doc_file("project_report.md"))
        
    with tab2:
        st.markdown(load_doc_file("architecture.md"))
        
    with tab3:
        st.markdown(load_doc_file("viva_questions.md"))
        
    with tab4:
        st.markdown(load_doc_file("presentation_outline.md"))
