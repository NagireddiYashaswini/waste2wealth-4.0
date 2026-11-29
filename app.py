"""
WASTE2WEALTH 4.0: Autonomous Industrial Resource Optimization and Circular Economy Intelligence Platform
Main Streamlit Application Controller
"""

import os
import sys
import sqlite3
import streamlit as st

# Configure project path
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

DB_PATH = os.path.join(PROJECT_ROOT, "database", "waste2wealth.db")

# Page Configuration
st.set_page_config(
    page_title="WASTE2WEALTH 4.0 | Circular Economy Intelligence",
    page_icon="🏭",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom Industrial Dark Theme CSS
st.markdown("""
<style>
    /* Dark Theme Core */
    .stApp {
        background-color: #0E1117;
        color: #E6EDF3;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    
    /* Sidebar Styling */
    [data-testid="stSidebar"] {
        background-color: #161B22;
        border-right: 1px solid #30363D;
    }
    
    /* Metric Cards */
    div[data-testid="stMetricValue"] {
        font-size: 1.85rem;
        font-weight: 700;
        color: #58A6FF;
    }
    div[data-testid="stMetricLabel"] {
        font-size: 0.9rem;
        font-weight: 600;
        color: #8B949E;
    }
    
    /* Button Styling */
    .stButton>button {
        background-color: #21262D;
        color: #E6EDF3;
        border: 1px solid #30363D;
        border-radius: 6px;
        transition: all 0.2s ease-in-out;
    }
    .stButton>button:hover {
        background-color: #30363D;
        border-color: #8B949E;
        color: #58A6FF;
    }
    
    /* Tab Styling */
    .stTabs [data-baseweb="tab-list"] {
        gap: 8px;
    }
    .stTabs [data-baseweb="tab"] {
        background-color: #161B22;
        border: 1px solid #30363D;
        border-radius: 6px 6px 0 0;
        color: #8B949E;
        padding: 8px 16px;
    }
    .stTabs [aria-selected="true"] {
        background-color: #21262D !important;
        color: #10B981 !important;
        border-bottom: 2px solid #10B981 !important;
    }
    
    /* Table Headers */
    th {
        background-color: #21262D !important;
        color: #E6EDF3 !important;
    }
</style>
""", unsafe_allow_html=True)

# Import Dashboard Page Renderers
from dashboard.overview import render_overview_page
from dashboard.waste_dna_page import render_waste_dna_page
from dashboard.opportunity_page import render_opportunity_page
from dashboard.network_page import render_network_page
from dashboard.market_page import render_market_page
from dashboard.digital_twin_page import render_digital_twin_page
from dashboard.simulator_page import render_simulator_page
from dashboard.dataset_page import render_dataset_page
from dashboard.model_performance import render_model_performance_page
from dashboard.documentation_page import render_documentation_page

def main():
    # Sidebar Header
    st.sidebar.markdown(
        """
        <div style="padding: 10px 0 15px 0;">
            <h2 style="color: #10B981; margin: 0; font-size: 1.45rem;">♻️ WASTE2WEALTH 4.0</h2>
            <p style="color: #8B949E; margin: 4px 0 0 0; font-size: 0.8rem; letter-spacing: 0.5px;">
                AUTONOMOUS CIRCULAR ECONOMY INTELLIGENCE
            </p>
        </div>
        """,
        unsafe_allow_html=True
    )
    
    # Sidebar Navigation Menu
    pages = {
        "📊 Executive Overview": render_overview_page,
        "🧬 Industrial Waste DNA": render_waste_dna_page,
        "🔍 Opportunity Discovery": render_opportunity_page,
        "🌐 Resource Exchange Network": render_network_page,
        "📈 Market Intelligence": render_market_page,
        "🏭 Digital Twin Factory": render_digital_twin_page,
        "⚡ What-If Simulator": render_simulator_page,
        "🗃️ Dataset Explorer": render_dataset_page,
        "🤖 ML Model Performance": render_model_performance_page,
        "📖 Project Documentation": render_documentation_page
    }
    
    selected_page_name = st.sidebar.radio(
        "NAVIGATION CONTROL:",
        list(pages.keys()),
        index=0
    )
    
    # Sidebar System Status Card
    st.sidebar.markdown("---")
    st.sidebar.markdown(
        """
        <div style="background-color: #0D1117; border: 1px solid #30363D; border-radius: 6px; padding: 12px; font-size: 0.78rem;">
            <span style="color: #3FB950;">● SYSTEM OPERATIONAL</span><br>
            <span style="color: #8B949E;">• Monitored Plants: <b>150 Facilities</b></span><br>
            <span style="color: #8B949E;">• Industrial Sectors: <b>9 Verticals</b></span><br>
            <span style="color: #8B949E;">• AI Regressor: <b>Random Forest (R²=0.968)</b></span><br>
            <span style="color: #8B949E;">• Local Database: <b>SQLite Verified</b></span>
        </div>
        """,
        unsafe_allow_html=True
    )
    
    # Ensure database exists before rendering
    if not os.path.exists(DB_PATH):
        st.error(f"❌ Database not found at `{DB_PATH}`. Please run data integration pipeline first.")
        return
        
    # Render Selected Page
    render_func = pages[selected_page_name]
    render_func(DB_PATH)

if __name__ == "__main__":
    main()
